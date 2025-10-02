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
    const mitreReferences = edgeTypeToMitreTechnique['GoldenCert'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://specterops.io/wp-content/uploads/sites/3/2022/06/Certified_Pre-Owned.pdf',
            link: 'https://specterops.io/wp-content/uploads/sites/3/2022/06/Certified_Pre-Owned.pdf',
        },
        {
            label: 'https://github.com/GhostPack/Certify/wiki/3-%E2%80%90-Domain-Persistence-Techniques#dpersist1---forging-certificates-with-stolen-ca-certificates',
            link: 'https://github.com/GhostPack/Certify/wiki/3-%E2%80%90-Domain-Persistence-Techniques#dpersist1---forging-certificates-with-stolen-ca-certificates',
        },
        {
            label: 'https://github.com/GhostPack/Certify',
            link: 'https://github.com/GhostPack/Certify',
        },
        {
            label: 'https://github.com/GhostPack/Rubeus',
            link: 'https://github.com/GhostPack/Rubeus',
        },
        {
            label: 'https://github.com/ly4k/Certipy#golden-certificates',
            link: 'https://github.com/ly4k/Certipy#golden-certificates',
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
