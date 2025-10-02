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
    const mitreReferences = edgeTypeToMitreTechnique['ReadLAPSPassword'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://www.specterops.io/assets/resources/an_ace_up_the_sleeve.pdf',
            link: 'https://www.specterops.io/assets/resources/an_ace_up_the_sleeve.pdf',
        },
        {
            label: 'https://adsecurity.org/?p=3164',
            link: 'https://adsecurity.org/?p=3164',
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
