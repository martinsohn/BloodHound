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
    const mitreReferences = edgeTypeToMitreTechnique['HasSIDHistory'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://blog.harmj0y.net/redteaming/the-trustpocalypse/',
            link: 'https://blog.harmj0y.net/redteaming/the-trustpocalypse/',
        },
        {
            label: 'https://blog.harmj0y.net/redteaming/a-guide-to-attacking-domain-trusts/',
            link: 'https://blog.harmj0y.net/redteaming/a-guide-to-attacking-domain-trusts/',
        },
        {
            label: 'https://adsecurity.org/?p=1772',
            link: 'https://adsecurity.org/?p=1772',
        },
        {
            label: 'https://adsecurity.org/?tag=sidhistory',
            link: 'https://adsecurity.org/?tag=sidhistory',
        },
        {
            label: 'https://attack.mitre.org/techniques/T1178/',
            link: 'https://attack.mitre.org/techniques/T1178/',
        },
        {
            label: 'https://dirkjanm.io/active-directory-forest-trusts-part-one-how-does-sid-filtering-work/',
            link: 'https://dirkjanm.io/active-directory-forest-trusts-part-one-how-does-sid-filtering-work/',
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
