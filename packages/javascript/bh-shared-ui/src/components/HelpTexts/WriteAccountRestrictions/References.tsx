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
    const mitreReferences = edgeTypeToMitreTechnique['WriteAccountRestrictions'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://dirkjanm.io/abusing-forgotten-permissions-on-precreated-computer-objects-in-active-directory/',
            link: 'https://dirkjanm.io/abusing-forgotten-permissions-on-precreated-computer-objects-in-active-directory/',
        },
        {
            label: 'https://eladshamir.com/2019/01/28/Wagging-the-Dog.html',
            link: 'https://eladshamir.com/2019/01/28/Wagging-the-Dog.html',
        },
        {
            label: 'https://github.com/GhostPack/Rubeus#s4u',
            link: 'https://github.com/GhostPack/Rubeus#s4u',
        },
        {
            label: 'https://gist.github.com/HarmJ0y/224dbfef83febdaf885a8451e40d52ff',
            link: 'https://gist.github.com/HarmJ0y/224dbfef83febdaf885a8451e40d52ff',
        },
        {
            label: 'https://blog.harmj0y.net/redteaming/another-word-on-delegation/',
            link: 'https://blog.harmj0y.net/redteaming/another-word-on-delegation/',
        },
        {
            label: 'https://github.com/PowerShellMafia/PowerSploit/blob/dev/Recon/PowerView.ps1',
            link: 'https://github.com/PowerShellMafia/PowerSploit/blob/dev/Recon/PowerView.ps1',
        },
        {
            label: 'https://github.com/Kevin-Robertson/Powermad#new-machineaccount',
            link: 'https://github.com/Kevin-Robertson/Powermad#new-machineaccount',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/dacl',
            link: 'https://www.thehacker.recipes/ad/movement/dacl',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/domain-settings/machineaccountquota',
            link: 'https://www.thehacker.recipes/ad/movement/domain-settings/machineaccountquota',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/kerberos/delegations/rbcd',
            link: 'https://www.thehacker.recipes/ad/movement/kerberos/delegations/rbcd',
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
