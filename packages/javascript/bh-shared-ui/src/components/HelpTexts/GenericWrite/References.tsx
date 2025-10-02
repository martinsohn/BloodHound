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
    const mitreReferences = edgeTypeToMitreTechnique['GenericWrite'] || [];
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
            label: 'https://blog.harmj0y.net/activedirectory/targeted-kerberoasting/',
            link: 'https://blog.harmj0y.net/activedirectory/targeted-kerberoasting/',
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
            label: 'https://github.com/Kevin-Robertson/Powermad#new-machineaccount',
            link: 'https://github.com/Kevin-Robertson/Powermad#new-machineaccount',
        },
        {
            label: 'https://github.com/eladshamir/Whisker',
            link: 'https://github.com/eladshamir/Whisker',
        },
        {
            label: 'https://posts.specterops.io/shadow-credentials-abusing-key-trust-account-mapping-for-takeover-8ee1a53566ab',
            link: 'https://posts.specterops.io/shadow-credentials-abusing-key-trust-account-mapping-for-takeover-8ee1a53566ab',
        },
        {
            label: 'https://labs.withsecure.com/publications/ou-having-a-laugh',
            link: 'https://labs.withsecure.com/publications/ou-having-a-laugh',
        },
        {
            label: 'https://www.synacktiv.com/publications/ounedpy-exploiting-hidden-organizational-units-acl-attack-vectors-in-active-directory',
            link: 'https://www.synacktiv.com/publications/ounedpy-exploiting-hidden-organizational-units-acl-attack-vectors-in-active-directory',
        },
        {
            label: 'https://specterops.io/wp-content/uploads/sites/3/2022/06/Certified_Pre-Owned.pdf',
            link: 'https://specterops.io/wp-content/uploads/sites/3/2022/06/Certified_Pre-Owned.pdf',
        },
        {
            label: 'https://decoder.cloud/2023/11/20/a-deep-dive-in-cert-publishers-group/',
            link: 'https://decoder.cloud/2023/11/20/a-deep-dive-in-cert-publishers-group/',
        },
        {
            label: 'https://posts.specterops.io/adcs-esc13-abuse-technique-fda4272fbd53',
            link: 'https://posts.specterops.io/adcs-esc13-abuse-technique-fda4272fbd53',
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
