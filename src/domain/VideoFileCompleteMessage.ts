/*
 * Copyright 2026 IROHA LAB
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { MQMessage } from './MQMessage';

/**
 * Metadata carried by a video-file-complete message. Paths are already normalized
 * (relative to the bangumi folder) by the download manager or blob storage URLs by the video manager.
 */
export interface VideoFileCompleteMetadata {
    width?: number;
    height?: number;
    duration?: number;
    dominantColorOfThumbnail?: string;
    thumbnailPath?: string;
    keyframeImagePathList?: string[];
    frameWidth?: number;
    frameHeight?: number;
    tileSize?: number;
}

/**
 * Sent by the download manager once a video file is downloaded/processed.
 * Replaces the legacy Albireo `download_complete` HTTP RPC.
 */
export interface VideoFileCompleteMessage extends MQMessage {
    id: string;
    videoId: string;
    bangumiId: string;
    filePathList: string[];
    metadata: VideoFileCompleteMetadata | null;
}
