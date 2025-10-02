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
    const mitreReferences = edgeTypeToMitreTechnique['ReadGMSAPassword'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://www.dsinternals.com/en/retrieving-cleartext-gmsa-passwords-from-active-directory/',
            link: 'https://www.dsinternals.com/en/retrieving-cleartext-gmsa-passwords-from-active-directory/',
        },
        {
            label: 'https://www.powershellgallery.com/packages/DSInternals/',
            link: 'https://www.powershellgallery.com/packages/DSInternals/',
        },
        {
            label: 'https://github.com/markgamache/gMSA/tree/master/PSgMSAPwd',
            link: 'https://github.com/markgamache/gMSA/tree/master/PSgMSAPwd',
        },
        {
            label: 'https://adsecurity.org/?p=36',
            link: 'https://adsecurity.org/?p=36',
        },
        {
            label: 'https://adsecurity.org/?p=2535',
            link: 'https://adsecurity.org/?p=2535',
        },
        {
            label: 'https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventID=4662',
            link: 'https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventID=4662',
        },
        {
            label: 'https://www.thehacker.recipes/ad/movement/dacl/readgmsapassword',
            link: 'https://www.thehacker.recipes/ad/movement/dacl/readgmsapassword',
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
