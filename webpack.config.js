import CopyWebpackPlugin from 'copy-webpack-plugin';
import defaultConfig from '@wordpress/scripts/config/webpack.config.js';

export default {
    ...defaultConfig,
    entry: {
        admin: './src/admin.scss',
        front: [ './src/front.js', './src/front.scss' ],
    },
    // WordPress dependencies are declared by the PHP asset registrations.
    plugins: [
        ...defaultConfig.plugins.filter( ( plugin ) =>
            ! [ 'DependencyExtractionWebpackPlugin', 'RtlCssPlugin' ].includes( plugin.constructor.name )
        ),
        // PHP uses a stable URL for the attachment count icon.
        new CopyWebpackPlugin( {
            patterns: [ { from: 'src/gfx/attachment.png', to: 'images/attachment.png' } ],
        } ),
    ],
};
