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

import { Box, Link } from '@mui/material';
import React, { FC } from 'react';
import {
    edgeTypeToMitreTechnique,
    formatMitreTechniqueLabel,
    getMitreTechniqueUrl,
} from '../../../utils/mitreAttackMappings';

const References: FC = () => {
    const mitreReferences = edgeTypeToMitreTechnique['AddSelf'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://github.com/PowerShellMafia/PowerSploit/blob/dev/Recon/PowerView.ps1',
            link: 'https://github.com/PowerShellMafia/PowerSploit/blob/dev/Recon/PowerView.ps1',
        },
        {
            label: 'https://www.youtube.com/watch?v=z8thoG7gPd0',
            link: 'https://www.youtube.com/watch?v=z8thoG7gPd0',
        },
        {
            label: 'https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventID=4728',
            link: 'https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventID=4728',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/dacl/addmember',
            link: 'https://www.thehacker.recipes/ad/movement/dacl/addmember',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/dacl#bloodhound-edges',
            link: 'https://www.thehacker.recipes/ad/movement/dacl#bloodhound-edges',
        },
    ];
    return (
        <Box sx={{ overflowX: 'auto' }}>
            {references.map((reference) => {
                return (
                    <React.Fragment key={reference.link}>
                        <Link target='_blank' rel='noopener noreferrer' href={reference.link}>
                            {reference.label}
                        </Link>
                        <br />
                    </React.Fragment>
                );
            })}
        </Box>
    );
};

export default References;
