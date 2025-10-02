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
    const mitreReferences = edgeTypeToMitreTechnique['AllExtendedRights'] || [];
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
            label: 'https://www.youtube.com/watch?v=z8thoG7gPd0',
            link: 'https://www.youtube.com/watch?v=z8thoG7gPd0',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/dacl/forcechangepassword',
            link: 'https://www.thehacker.recipes/ad/movement/dacl/forcechangepassword',
        },
        {
            label: 'https://learn.microsoft.com/en-us/powershell/module/laps/get-lapsadpassword',
            link: 'https://learn.microsoft.com/en-us/powershell/module/laps/get-lapsadpassword',
        },
        {
            label: 'https://github.com/xpn/RandomTSScripts/tree/master/lapsv2decrypt',
            link: 'https://github.com/xpn/RandomTSScripts/tree/master/lapsv2decrypt',
        },
        {
            label: 'https://github.com/CravateRouge/bloodyAD',
            link: 'https://github.com/CravateRouge/bloodyAD',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/credentials/dumping/dcsync',
            link: 'https://www.thehacker.recipes/ad/movement/credentials/dumping/dcsync',
        },
        {
            label: 'https://github.com/ly4k/Certipy',
            link: 'https://github.com/ly4k/Certipy',
        },
        {
            label: 'https://github.com/GhostPack/Certify',
            link: 'https://github.com/GhostPack/Certify',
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
