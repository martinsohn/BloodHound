// Copyright 2023 Specter Ops, Inc.
//
// Licensed under the Apache License, Version 2.0
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//
// SPDX-License-Identifier: Apache-2.0

import { edgeTypeToMitreTechnique } from './mitreAttackMappings';

export const downloadFile = ({ data, fileName, fileType }: { data: any; fileName: string; fileType: string }) => {
    const blob = new Blob([data], { type: fileType });
    // create an anchor tag and dispatch a click event on it to trigger download
    const a = document.createElement('a');
    a.download = fileName;
    a.href = window.URL.createObjectURL(blob);
    const clickEvent = new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true,
    });
    a.dispatchEvent(clickEvent);
    a.remove();
};

export const exportToJson = (data: any) => {
    downloadFile({
        data: JSON.stringify(data),
        fileName: 'bh-graph.json',
        fileType: 'text/json',
    });
};

export const exportToMitreAttack = (data: any) => {
    if (!data) return;

    const techniques = new Map<
        string,
        { id: string; name: string; tactics: Set<string>; count: number; edges: Set<string> }
    >();

    // Extract edges from graph data
    const edges = data.edges || [];

    edges.forEach((edge: any) => {
        const edgeType = edge.label || edge.kind || edge.type;
        const mitreMappings = edgeTypeToMitreTechnique[edgeType];

        if (mitreMappings) {
            mitreMappings.forEach((mapping) => {
                if (techniques.has(mapping.techniqueID)) {
                    const existing = techniques.get(mapping.techniqueID)!;
                    existing.count += 1;
                    existing.edges.add(edgeType);
                    mapping.tactic.forEach((t) => existing.tactics.add(t));
                } else {
                    techniques.set(mapping.techniqueID, {
                        id: mapping.techniqueID,
                        name: mapping.techniqueName,
                        tactics: new Set(mapping.tactic),
                        count: 1,
                        edges: new Set([edgeType]),
                    });
                }
            });
        }
    });

    // Identify parent techniques that have subtechniques in the dataset
    const parentTechniquesWithSubtechniques = new Set<string>();
    techniques.forEach((tech) => {
        if (tech.id.includes('.')) {
            // This is a subtechnique, extract parent ID
            const parentId = tech.id.split('.')[0];
            parentTechniquesWithSubtechniques.add(parentId);
        }
    });

    // Calculate min and max scores for color gradient
    const counts = Array.from(techniques.values()).map((tech) => tech.count);
    const minScore = Math.min(...counts);
    const maxScore = Math.max(...counts);

    // Helper function to calculate color based on score
    const getColorForScore = (score: number): string => {
        if (minScore === maxScore) {
            // Single value - use middle color (pink)
            return '#FF8080';
        }

        // Normalize score to 0-1 range
        const normalized = (score - minScore) / (maxScore - minScore);

        // Interpolate from white (#FFFFFF) to red (#FF0000)
        const red = 255;
        const green = Math.round(255 * (1 - normalized));
        const blue = Math.round(255 * (1 - normalized));

        // Convert to hex
        return `#${red.toString(16).toUpperCase().padStart(2, '0')}${green.toString(16).toUpperCase().padStart(2, '0')}${blue.toString(16).toUpperCase().padStart(2, '0')}`;
    };

    // Convert to MITRE ATT&CK Navigator format
    const mitreLayer = {
        name: 'layer',
        versions: {
            attack: '17',
            navigator: '5.1.1',
            layer: '4.5',
        },
        domain: 'enterprise-attack',
        techniques: Array.from(techniques.values()).flatMap((tech) =>
            Array.from(tech.tactics).map((tactic) => ({
                techniqueID: tech.id,
                tactic: tactic.toLowerCase().replace(/ /g, '-'),
                color: getColorForScore(tech.count),
                score: tech.count,
                comment: '',
                enabled: true,
                metadata: [
                    {
                        name: 'edges',
                        value: Array.from(tech.edges).join(', '),
                    },
                ],
                links: [],
                showSubtechniques: parentTechniquesWithSubtechniques.has(tech.id),
            }))
        ),
    };

    downloadFile({
        data: JSON.stringify(mitreLayer, null, 2),
        fileName: 'bh-mitre-attack.json',
        fileType: 'application/json',
    });
};
