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
    const mitreReferences = edgeTypeToMitreTechnique['SQLAdmin'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://github.com/NetSPI/PowerUpSQL/wiki',
            link: 'https://github.com/NetSPI/PowerUpSQL/wiki',
        },
        {
            label: 'https://www.slideshare.net/nullbind/powerupsql-2018-blackhat-usa-arsenal-presentation',
            link: 'https://www.slideshare.net/nullbind/powerupsql-2018-blackhat-usa-arsenal-presentation',
        },
        {
            label: 'https://sqlwiki.netspi.com/attackQueries/executingOSCommands/#sqlserver',
            link: 'https://sqlwiki.netspi.com/attackQueries/executingOSCommands/#sqlserver',
        },
        {
            label: 'https://docs.microsoft.com/en-us/sql/database-engine/configure-windows/configure-windows-service-accounts-and-permissions?view=sql-server-2017',
            link: 'https://docs.microsoft.com/en-us/sql/database-engine/configure-windows/configure-windows-service-accounts-and-permissions?view=sql-server-2017',
        },
        {
            label: 'https://blog.netspi.com/finding-sensitive-data-domain-sql-servers-using-powerupsql/',
            link: 'https://blog.netspi.com/finding-sensitive-data-domain-sql-servers-using-powerupsql/',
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
