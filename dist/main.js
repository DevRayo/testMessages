/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/app.module.ts":
/*!***************************!*\
  !*** ./src/app.module.ts ***!
  \***************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const app_service_1 = __webpack_require__(/*! ./app.service */ "./src/app.service.ts");
const tiktok_module_1 = __webpack_require__(/*! ./modules/sender/tiktok/tiktok.module */ "./src/modules/sender/tiktok/tiktok.module.ts");
const configuration_1 = __webpack_require__(/*! ./config/configuration */ "./src/config/configuration.ts");
const api_key_guard_1 = __webpack_require__(/*! ./common/guards/api-key.guard */ "./src/common/guards/api-key.guard.ts");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const database_module_1 = __webpack_require__(/*! ./modules/database/database.module */ "./src/modules/database/database.module.ts");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [configuration_1.configuration],
                envFilePath: ['.env', '.env.local'],
            }),
            tiktok_module_1.TiktokModule,
            typeorm_1.TypeOrmModule.forRoot({
                type: 'mysql',
                host: 'localhost',
                port: 3306,
                username: 'root',
                password: '@53Qu09po#',
                database: 'middleware',
                entities: [__dirname + '/**/*.entity{.ts,.js}'],
                autoLoadEntities: true,
                synchronize: false,
                logging: true,
            }),
            database_module_1.DatabaseModule,
        ],
        providers: [
            app_service_1.AppService,
            {
                provide: core_1.APP_GUARD,
                useClass: api_key_guard_1.ApiKeyGuard,
            },
        ],
    })
], AppModule);


/***/ }),

/***/ "./src/app.service.ts":
/*!****************************!*\
  !*** ./src/app.service.ts ***!
  \****************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
let AppService = class AppService {
    getHealth() {
        return {
            message: 'TikTok Webhook Service is running!',
            status: 'healthy',
            timestamp: new Date().toISOString(),
        };
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)()
], AppService);


/***/ }),

/***/ "./src/common/decorators/api-key-auth.decorator.ts":
/*!*********************************************************!*\
  !*** ./src/common/decorators/api-key-auth.decorator.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ApiKeyAuth = ApiKeyAuth;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const api_key_guard_1 = __webpack_require__(/*! ../guards/api-key.guard */ "./src/common/guards/api-key.guard.ts");
function ApiKeyAuth() {
    return (0, common_1.applyDecorators)((0, common_1.UseGuards)(api_key_guard_1.ApiKeyGuard), (0, swagger_1.ApiSecurity)('X-API-Key'));
}


/***/ }),

/***/ "./src/common/decorators/public.decorator.ts":
/*!***************************************************!*\
  !*** ./src/common/decorators/public.decorator.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Public = exports.IS_PUBLIC_KEY = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
exports.IS_PUBLIC_KEY = 'isPublic';
const Public = () => (0, common_1.SetMetadata)(exports.IS_PUBLIC_KEY, true);
exports.Public = Public;


/***/ }),

/***/ "./src/common/guards/api-key.guard.ts":
/*!********************************************!*\
  !*** ./src/common/guards/api-key.guard.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ApiKeyGuard = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const public_decorator_1 = __webpack_require__(/*! ../decorators/public.decorator */ "./src/common/decorators/public.decorator.ts");
let ApiKeyGuard = class ApiKeyGuard {
    constructor(configService, reflector) {
        this.configService = configService;
        this.reflector = reflector;
    }
    canActivate(context) {
        const isPublic = this.reflector.getAllAndOverride(public_decorator_1.IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const apiKey = request.headers['x-api-key'];
        const validApiKey = this.configService.get('API_KEY');
        if (!validApiKey) {
            throw new common_1.UnauthorizedException('API Key validation not configured');
        }
        if (!apiKey) {
            throw new common_1.UnauthorizedException('Missing API Key. Provide X-API-Key header');
        }
        if (apiKey !== validApiKey) {
            throw new common_1.UnauthorizedException('Invalid API Key');
        }
        return true;
    }
};
exports.ApiKeyGuard = ApiKeyGuard;
exports.ApiKeyGuard = ApiKeyGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object, typeof (_b = typeof core_1.Reflector !== "undefined" && core_1.Reflector) === "function" ? _b : Object])
], ApiKeyGuard);


/***/ }),

/***/ "./src/config/configuration.ts":
/*!*************************************!*\
  !*** ./src/config/configuration.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.configuration = void 0;
const configuration = () => ({
    port: parseInt(process.env.PORT, 10) || 3000,
    nodeEnv: process.env.NODE_ENV,
    app: {
        name: process.env.APP_NAME,
        version: process.env.APP_VERSION,
    },
    messagingGateway: {
        defaultProvider: process.env.MESSAGING_DEFAULT_PROVIDER || 'chat2desk',
        enableMulticast: process.env.MESSAGING_ENABLE_MULTICAST === 'true',
        providers: {
            chat2desk: {
                enabled: process.env.CHAT2DESK_ENABLED !== 'false',
                apiUrl: process.env.CHAT2DESK_API_URL || 'https://api.chat2desk.com.mx',
                apiToken: process.env.CHAT2DESK_API_TOKEN,
                channelId: process.env.CHAT2DESK_CHANNEL_ID || '1',
            },
        },
    },
    sender: {
        defaultPlatform: process.env.SENDER_DEFAULT_PLATFORM || 'tiktok',
        platforms: {
            tiktok: {
                enabled: process.env.SENDER_TIKTOK_ENABLED !== 'false',
                clientKey: process.env.TIKTOK_CLIENT_KEY,
                clientSecret: process.env.TIKTOK_CLIENT_SECRET,
                redirectUri: process.env.TIKTOK_REDIRECT_URI,
                authUrl: process.env.TIKTOK_AUTH_URL || 'https://business-api.tiktok.com/portal/auth',
                businessApiUrl: process.env.TIKTOK_BUSINESS_API_URL || 'https://business-api.tiktok.com',
                messagingApiVersion: process.env.TIKTOK_MESSAGING_API_VERSION || 'v1.0',
                tokenUrl: process.env.TIKTOK_TOKEN_URL ||
                    'https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token/',
                webhookSecret: process.env.TIKTOK_WEBHOOK_SECRET,
                webhookVerifyToken: process.env.TIKTOK_WEBHOOK_VERIFY_TOKEN,
            },
        },
    },
});
exports.configuration = configuration;


/***/ }),

/***/ "./src/modules/database/database.module.ts":
/*!*************************************************!*\
  !*** ./src/modules/database/database.module.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DatabaseModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const channel_entity_1 = __webpack_require__(/*! ./entities/channel.entity */ "./src/modules/database/entities/channel.entity.ts");
const integration_account_entity_1 = __webpack_require__(/*! ./entities/integration-account.entity */ "./src/modules/database/entities/integration-account.entity.ts");
const oauth_scope_entity_1 = __webpack_require__(/*! ./entities/oauth-scope.entity */ "./src/modules/database/entities/oauth-scope.entity.ts");
const account_scope_entity_1 = __webpack_require__(/*! ./entities/account-scope.entity */ "./src/modules/database/entities/account-scope.entity.ts");
const message_event_log_entity_1 = __webpack_require__(/*! ./entities/message-event-log.entity */ "./src/modules/database/entities/message-event-log.entity.ts");
const message_event_log_service_1 = __webpack_require__(/*! ./services/message-event-log.service */ "./src/modules/database/services/message-event-log.service.ts");
const integration_account_service_1 = __webpack_require__(/*! ./services/integration-account.service */ "./src/modules/database/services/integration-account.service.ts");
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                channel_entity_1.Channel,
                message_event_log_entity_1.MessageEventLog,
                integration_account_entity_1.IntegrationAccount,
                oauth_scope_entity_1.OauthScope,
                account_scope_entity_1.AccountScope,
            ]),
        ],
        providers: [message_event_log_service_1.MessageEventLogSevice, integration_account_service_1.IntegrationAccountService,],
        exports: [
            typeorm_1.TypeOrmModule,
            message_event_log_service_1.MessageEventLogSevice,
            integration_account_service_1.IntegrationAccountService,
        ],
    })
], DatabaseModule);


/***/ }),

/***/ "./src/modules/database/entities/account-scope.entity.ts":
/*!***************************************************************!*\
  !*** ./src/modules/database/entities/account-scope.entity.ts ***!
  \***************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AccountScope = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const integration_account_entity_1 = __webpack_require__(/*! ./integration-account.entity */ "./src/modules/database/entities/integration-account.entity.ts");
const oauth_scope_entity_1 = __webpack_require__(/*! ./oauth-scope.entity */ "./src/modules/database/entities/oauth-scope.entity.ts");
let AccountScope = class AccountScope {
};
exports.AccountScope = AccountScope;
__decorate([
    (0, typeorm_1.PrimaryColumn)(),
    __metadata("design:type", Number)
], AccountScope.prototype, "account_id", void 0);
__decorate([
    (0, typeorm_1.PrimaryColumn)(),
    __metadata("design:type", Number)
], AccountScope.prototype, "scope_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => integration_account_entity_1.IntegrationAccount, (account) => account.scopes, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'account_id' }),
    __metadata("design:type", typeof (_a = typeof integration_account_entity_1.IntegrationAccount !== "undefined" && integration_account_entity_1.IntegrationAccount) === "function" ? _a : Object)
], AccountScope.prototype, "account", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => oauth_scope_entity_1.OauthScope, (scope) => scope.accounts, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'scope_id' }),
    __metadata("design:type", typeof (_b = typeof oauth_scope_entity_1.OauthScope !== "undefined" && oauth_scope_entity_1.OauthScope) === "function" ? _b : Object)
], AccountScope.prototype, "scope", void 0);
exports.AccountScope = AccountScope = __decorate([
    (0, typeorm_1.Entity)('account_scope')
], AccountScope);


/***/ }),

/***/ "./src/modules/database/entities/channel.entity.ts":
/*!*********************************************************!*\
  !*** ./src/modules/database/entities/channel.entity.ts ***!
  \*********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Channel = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const integration_account_entity_1 = __webpack_require__(/*! ./integration-account.entity */ "./src/modules/database/entities/integration-account.entity.ts");
const message_event_log_entity_1 = __webpack_require__(/*! ./message-event-log.entity */ "./src/modules/database/entities/message-event-log.entity.ts");
let Channel = class Channel {
};
exports.Channel = Channel;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Channel.prototype, "channel_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255 }),
    __metadata("design:type", String)
], Channel.prototype, "channel_name", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['whatsapp', 'tiktok', 'sms'],
    }),
    __metadata("design:type", String)
], Channel.prototype, "channel_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100, unique: true }),
    __metadata("design:type", String)
], Channel.prototype, "channelid_c2d", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 512 }),
    __metadata("design:type", String)
], Channel.prototype, "token_c2d", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 512, nullable: true }),
    __metadata("design:type", String)
], Channel.prototype, "token_zender", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100, nullable: true }),
    __metadata("design:type", String)
], Channel.prototype, "device_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 50, nullable: true }),
    __metadata("design:type", String)
], Channel.prototype, "sim_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 20 }),
    __metadata("design:type", String)
], Channel.prototype, "phone_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], Channel.prototype, "creation_date", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'datetime',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], Channel.prototype, "modification_date", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], Channel.prototype, "is_deleted", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => integration_account_entity_1.IntegrationAccount, (account) => account.channel),
    __metadata("design:type", Array)
], Channel.prototype, "integration_accounts", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => message_event_log_entity_1.MessageEventLog, (event) => event.channel),
    __metadata("design:type", Array)
], Channel.prototype, "events", void 0);
exports.Channel = Channel = __decorate([
    (0, typeorm_1.Entity)('channels')
], Channel);


/***/ }),

/***/ "./src/modules/database/entities/integration-account.entity.ts":
/*!*********************************************************************!*\
  !*** ./src/modules/database/entities/integration-account.entity.ts ***!
  \*********************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IntegrationAccount = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const channel_entity_1 = __webpack_require__(/*! ./channel.entity */ "./src/modules/database/entities/channel.entity.ts");
const account_scope_entity_1 = __webpack_require__(/*! ./account-scope.entity */ "./src/modules/database/entities/account-scope.entity.ts");
let IntegrationAccount = class IntegrationAccount {
};
exports.IntegrationAccount = IntegrationAccount;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], IntegrationAccount.prototype, "account_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], IntegrationAccount.prototype, "channel_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100 }),
    __metadata("design:type", String)
], IntegrationAccount.prototype, "external_user_id", void 0);
__decorate([
    (0, typeorm_1.Column)('text'),
    __metadata("design:type", String)
], IntegrationAccount.prototype, "access_token", void 0);
__decorate([
    (0, typeorm_1.Column)('text'),
    __metadata("design:type", String)
], IntegrationAccount.prototype, "refresh_token", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'datetime' }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], IntegrationAccount.prototype, "expiration_token", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: true }),
    __metadata("design:type", String)
], IntegrationAccount.prototype, "webhook_secret", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], IntegrationAccount.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'datetime',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], IntegrationAccount.prototype, "updated_at", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => channel_entity_1.Channel, (channel) => channel.integration_accounts),
    (0, typeorm_1.JoinColumn)({ name: 'channel_id' }),
    __metadata("design:type", typeof (_d = typeof channel_entity_1.Channel !== "undefined" && channel_entity_1.Channel) === "function" ? _d : Object)
], IntegrationAccount.prototype, "channel", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => account_scope_entity_1.AccountScope, (as) => as.account),
    __metadata("design:type", Array)
], IntegrationAccount.prototype, "scopes", void 0);
exports.IntegrationAccount = IntegrationAccount = __decorate([
    (0, typeorm_1.Entity)('integration_account')
], IntegrationAccount);


/***/ }),

/***/ "./src/modules/database/entities/message-event-log.entity.ts":
/*!*******************************************************************!*\
  !*** ./src/modules/database/entities/message-event-log.entity.ts ***!
  \*******************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MessageEventLog = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const channel_entity_1 = __webpack_require__(/*! ./channel.entity */ "./src/modules/database/entities/channel.entity.ts");
let MessageEventLog = class MessageEventLog {
};
exports.MessageEventLog = MessageEventLog;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MessageEventLog.prototype, "event_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], MessageEventLog.prototype, "channel_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 20 }),
    __metadata("design:type", String)
], MessageEventLog.prototype, "origin_phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 20 }),
    __metadata("design:type", String)
], MessageEventLog.prototype, "destination_phone", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['inbound', 'outbound'],
    }),
    __metadata("design:type", String)
], MessageEventLog.prototype, "message_type", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['sent', 'fail'],
    }),
    __metadata("design:type", String)
], MessageEventLog.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], MessageEventLog.prototype, "payload", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], MessageEventLog.prototype, "event_at", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => channel_entity_1.Channel, (channel) => channel.events),
    (0, typeorm_1.JoinColumn)({ name: 'channel_id' }),
    __metadata("design:type", typeof (_b = typeof channel_entity_1.Channel !== "undefined" && channel_entity_1.Channel) === "function" ? _b : Object)
], MessageEventLog.prototype, "channel", void 0);
exports.MessageEventLog = MessageEventLog = __decorate([
    (0, typeorm_1.Entity)('message_event_log')
], MessageEventLog);


/***/ }),

/***/ "./src/modules/database/entities/oauth-scope.entity.ts":
/*!*************************************************************!*\
  !*** ./src/modules/database/entities/oauth-scope.entity.ts ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OauthScope = void 0;
const typeorm_1 = __webpack_require__(/*! typeorm */ "typeorm");
const account_scope_entity_1 = __webpack_require__(/*! ./account-scope.entity */ "./src/modules/database/entities/account-scope.entity.ts");
let OauthScope = class OauthScope {
};
exports.OauthScope = OauthScope;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], OauthScope.prototype, "scope_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 100, unique: true }),
    __metadata("design:type", String)
], OauthScope.prototype, "scope_name", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => account_scope_entity_1.AccountScope, (as) => as.scope),
    __metadata("design:type", Array)
], OauthScope.prototype, "accounts", void 0);
exports.OauthScope = OauthScope = __decorate([
    (0, typeorm_1.Entity)('oauth_scope')
], OauthScope);


/***/ }),

/***/ "./src/modules/database/services/integration-account.service.ts":
/*!**********************************************************************!*\
  !*** ./src/modules/database/services/integration-account.service.ts ***!
  \**********************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IntegrationAccountService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const integration_account_entity_1 = __webpack_require__(/*! ../entities/integration-account.entity */ "./src/modules/database/entities/integration-account.entity.ts");
let IntegrationAccountService = class IntegrationAccountService {
    constructor(integrationAccountRepository) {
        this.integrationAccountRepository = integrationAccountRepository;
    }
    async saveTikTokAuth(data) {
        const expirationDate = new Date(Date.now() + data.expires_in * 1000);
        const account = this.integrationAccountRepository.create({
            channel_id: data.channel_id,
            external_user_id: data.external_user_id,
            access_token: data.access_token,
            refresh_token: data.refresh_token,
            expiration_token: expirationDate,
            webhook_secret: data.webhook_secret,
        });
        return this.integrationAccountRepository.save(account);
    }
};
exports.IntegrationAccountService = IntegrationAccountService;
exports.IntegrationAccountService = IntegrationAccountService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(integration_account_entity_1.IntegrationAccount)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], IntegrationAccountService);


/***/ }),

/***/ "./src/modules/database/services/message-event-log.service.ts":
/*!********************************************************************!*\
  !*** ./src/modules/database/services/message-event-log.service.ts ***!
  \********************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MessageEventLogSevice = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const typeorm_1 = __webpack_require__(/*! @nestjs/typeorm */ "@nestjs/typeorm");
const typeorm_2 = __webpack_require__(/*! typeorm */ "typeorm");
const message_event_log_entity_1 = __webpack_require__(/*! ../entities/message-event-log.entity */ "./src/modules/database/entities/message-event-log.entity.ts");
let MessageEventLogSevice = class MessageEventLogSevice {
    constructor(eventRepository) {
        this.eventRepository = eventRepository;
    }
    async logEvent(data) {
        const event = this.eventRepository.create({
            ...data,
        });
        return this.eventRepository.save(event);
    }
};
exports.MessageEventLogSevice = MessageEventLogSevice;
exports.MessageEventLogSevice = MessageEventLogSevice = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(message_event_log_entity_1.MessageEventLog)),
    __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object])
], MessageEventLogSevice);


/***/ }),

/***/ "./src/modules/messaging-gateway/enums/provider-type.enum.ts":
/*!*******************************************************************!*\
  !*** ./src/modules/messaging-gateway/enums/provider-type.enum.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProviderType = void 0;
var ProviderType;
(function (ProviderType) {
    ProviderType["CHAT2DESK"] = "chat2desk";
})(ProviderType || (exports.ProviderType = ProviderType = {}));


/***/ }),

/***/ "./src/modules/messaging-gateway/mappers/tiktok-to-generic.mapper.ts":
/*!***************************************************************************!*\
  !*** ./src/modules/messaging-gateway/mappers/tiktok-to-generic.mapper.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TikTokToGenericMapper = void 0;
class TikTokToGenericMapper {
    toGeneric(tiktokMessage, destination) {
        const message = tiktokMessage.message || tiktokMessage;
        const sender = message.sender || {};
        const content = message.content || {};
        const genericMessage = {
            source: 'tiktok',
            destination: destination,
            content: {
                text: this.extractMessageBody(content),
                type: message.message_type,
            },
            sender: {
                id: sender.id || sender.user_id || message.conversation_id,
                nickname: sender.nickname || sender.display_name || 'TikTok User',
                avatar: sender.avatar_url || sender.profile_picture_url,
            },
            metadata: {
                external_id: message.message_id || message.id,
                conversation_id: message.conversation_id,
                message_type: message.message_type,
                timestamp: message.timestamp || message.created_at,
                tiktok_sender: sender,
            },
        };
        if (content.attachment_url || content.media_url) {
            genericMessage.content.attachmentUrl = content.attachment_url || content.media_url;
            genericMessage.content.attachmentFilename =
                content.attachment_filename || this.generateFilename(content);
        }
        if (content.location) {
            genericMessage.content.location = `${content.location.latitude} ${content.location.longitude}`;
        }
        return genericMessage;
    }
    extractMessageBody(content) {
        if (typeof content === 'string') {
            return content;
        }
        if (content.text) {
            return content.text.body || content.text;
        }
        if (content.body) {
            return content.body;
        }
        if (content.message) {
            return content.message;
        }
        return '[No text content]';
    }
    generateFilename(content) {
        const messageType = content.message_type || content.type || 'file';
        const timestamp = Date.now();
        const extensionMap = {
            image: 'jpg',
            video: 'mp4',
            audio: 'mp3',
            document: 'pdf',
        };
        const extension = extensionMap[messageType.toLowerCase()] || 'bin';
        return `tiktok_${messageType}_${timestamp}.${extension}`;
    }
}
exports.TikTokToGenericMapper = TikTokToGenericMapper;


/***/ }),

/***/ "./src/modules/messaging-gateway/messaging-gateway.module.ts":
/*!*******************************************************************!*\
  !*** ./src/modules/messaging-gateway/messaging-gateway.module.ts ***!
  \*******************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MessagingGatewayModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const messaging_gateway_service_1 = __webpack_require__(/*! ./messaging-gateway.service */ "./src/modules/messaging-gateway/messaging-gateway.service.ts");
const provider_factory_1 = __webpack_require__(/*! ./providers/provider.factory */ "./src/modules/messaging-gateway/providers/provider.factory.ts");
const database_module_1 = __webpack_require__(/*! ../database/database.module */ "./src/modules/database/database.module.ts");
let MessagingGatewayModule = class MessagingGatewayModule {
};
exports.MessagingGatewayModule = MessagingGatewayModule;
exports.MessagingGatewayModule = MessagingGatewayModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule, database_module_1.DatabaseModule],
        providers: [messaging_gateway_service_1.MessagingGatewayService, provider_factory_1.ProviderFactory],
        exports: [messaging_gateway_service_1.MessagingGatewayService, provider_factory_1.ProviderFactory],
    })
], MessagingGatewayModule);


/***/ }),

/***/ "./src/modules/messaging-gateway/messaging-gateway.service.ts":
/*!********************************************************************!*\
  !*** ./src/modules/messaging-gateway/messaging-gateway.service.ts ***!
  \********************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MessagingGatewayService_1;
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MessagingGatewayService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const provider_factory_1 = __webpack_require__(/*! ./providers/provider.factory */ "./src/modules/messaging-gateway/providers/provider.factory.ts");
const provider_type_enum_1 = __webpack_require__(/*! ./enums/provider-type.enum */ "./src/modules/messaging-gateway/enums/provider-type.enum.ts");
const message_event_log_service_1 = __webpack_require__(/*! ../database/services/message-event-log.service */ "./src/modules/database/services/message-event-log.service.ts");
let MessagingGatewayService = MessagingGatewayService_1 = class MessagingGatewayService {
    constructor(providerFactory, configService, messageEventLogSevice) {
        this.providerFactory = providerFactory;
        this.configService = configService;
        this.messageEventLogSevice = messageEventLogSevice;
        this.logger = new common_1.Logger(MessagingGatewayService_1.name);
        this.providers = new Map();
        this.defaultProvider =
            this.configService.get('messagingGateway.defaultProvider') ||
                provider_type_enum_1.ProviderType.CHAT2DESK;
        this.initializeProviders();
    }
    initializeProviders() {
        const enabledProviders = this.providerFactory.getEnabledProviders();
        enabledProviders.forEach((providerType) => {
            try {
                const provider = this.providerFactory.createProvider(providerType);
                if (provider.isConfigured()) {
                    this.providers.set(providerType, provider);
                    this.logger.log(`Provider ${providerType} initialized and configured`);
                }
                else {
                    this.logger.warn(`Provider ${providerType} is enabled but not properly configured. Missing: ${provider.getRequiredConfig().join(', ')}`);
                }
            }
            catch (error) {
                this.logger.error(`Failed to initialize provider ${providerType}: ${error.message}`);
            }
        });
        if (this.providers.size === 0) {
            this.logger.warn('No providers are configured. Messages will not be sent.');
        }
    }
    async send(message) {
        return this.sendTo(message, this.defaultProvider);
    }
    async sendTo(message, providerType) {
        const provider = this.providers.get(providerType);
        if (!provider) {
            const error = `Provider ${providerType} is not available or not configured`;
            this.logger.error(error);
            return {
                success: false,
                error,
                provider: providerType,
            };
        }
        try {
            this.logger.log(`Sending message via ${providerType}`);
            return await provider.send(message);
        }
        catch (error) {
            this.logger.error(`Failed to send via ${providerType}: ${error.message}`, error.stack);
            return {
                success: false,
                error: error.message,
                provider: providerType,
            };
        }
    }
    async sendMultiple(message, providerTypes) {
        const targets = providerTypes || Array.from(this.providers.keys());
        this.logger.log(`Sending message to ${targets.length} providers: ${targets.join(', ')}`);
        const promises = targets.map((type) => this.sendTo(message, type));
        return Promise.all(promises);
    }
    getProvider(providerType) {
        return this.providers.get(providerType);
    }
    isProviderAvailable(providerType) {
        return this.providers.has(providerType);
    }
    getAvailableProviders() {
        return Array.from(this.providers.keys());
    }
    getDefaultProvider() {
        return this.defaultProvider;
    }
    hasProviders() {
        return this.providers.size > 0;
    }
    async testDatabaseConnection() {
        console.log('Iniciando prueba de conexión a MySQL...');
        const result = await this.messageEventLogSevice.logEvent({
            channel_id: 1,
            origin_phone: '+5211111111111',
            destination_phone: '+5212222222222',
            message_type: 'inbound',
            status: 'sent',
            payload: { test: 'conexion_ok' },
        });
        console.log('Evento guardado correctamente:', result);
    }
};
exports.MessagingGatewayService = MessagingGatewayService;
exports.MessagingGatewayService = MessagingGatewayService = MessagingGatewayService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof provider_factory_1.ProviderFactory !== "undefined" && provider_factory_1.ProviderFactory) === "function" ? _a : Object, typeof (_b = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _b : Object, typeof (_c = typeof message_event_log_service_1.MessageEventLogSevice !== "undefined" && message_event_log_service_1.MessageEventLogSevice) === "function" ? _c : Object])
], MessagingGatewayService);


/***/ }),

/***/ "./src/modules/messaging-gateway/providers/chat2desk/chat2desk.mapper.ts":
/*!*******************************************************************************!*\
  !*** ./src/modules/messaging-gateway/providers/chat2desk/chat2desk.mapper.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Chat2DeskMapper = void 0;
class Chat2DeskMapper {
    static toChat2Desk(genericMessage) {
        const chat2deskMessage = {
            channel_id: genericMessage.destination,
            body: genericMessage.content.text,
            from_client: {
                id: genericMessage.sender.id,
                nickname: genericMessage.sender.nickname || 'Unknown User',
                avatar: genericMessage.sender.avatar,
                phone: genericMessage.sender.phone ? Number(genericMessage.sender.phone) : undefined,
                custom_fields: genericMessage.sender.customFields,
            },
            extra_data: {
                external_id: genericMessage.metadata?.external_id || genericMessage.metadata?.message_id,
                conversation_id: genericMessage.metadata?.conversation_id,
                message_type: genericMessage.content.type || genericMessage.metadata?.message_type,
                timestamp: genericMessage.metadata?.timestamp,
                ...genericMessage.metadata,
            },
        };
        if (genericMessage.content.attachmentUrl) {
            chat2deskMessage.attachment = genericMessage.content.attachmentUrl;
            chat2deskMessage.attachment_filename =
                genericMessage.content.attachmentFilename || 'attachment';
        }
        if (genericMessage.content.location) {
            chat2deskMessage.location = genericMessage.content.location;
        }
        return chat2deskMessage;
    }
}
exports.Chat2DeskMapper = Chat2DeskMapper;


/***/ }),

/***/ "./src/modules/messaging-gateway/providers/chat2desk/chat2desk.provider.ts":
/*!*********************************************************************************!*\
  !*** ./src/modules/messaging-gateway/providers/chat2desk/chat2desk.provider.ts ***!
  \*********************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var Chat2DeskProvider_1;
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Chat2DeskProvider = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
const chat2desk_mapper_1 = __webpack_require__(/*! ./chat2desk.mapper */ "./src/modules/messaging-gateway/providers/chat2desk/chat2desk.mapper.ts");
const provider_type_enum_1 = __webpack_require__(/*! ../../enums/provider-type.enum */ "./src/modules/messaging-gateway/enums/provider-type.enum.ts");
let Chat2DeskProvider = Chat2DeskProvider_1 = class Chat2DeskProvider {
    constructor(httpService, config) {
        this.httpService = httpService;
        this.logger = new common_1.Logger(Chat2DeskProvider_1.name);
        this.config = config;
    }
    getName() {
        return provider_type_enum_1.ProviderType.CHAT2DESK;
    }
    getRequiredConfig() {
        return ['apiUrl', 'apiToken', 'channelId'];
    }
    isConfigured() {
        return !!(this.config.apiUrl && this.config.apiToken && this.config.channelId);
    }
    async send(message) {
        try {
            const chat2deskMessage = chat2desk_mapper_1.Chat2DeskMapper.toChat2Desk(message);
            const endpoint = `${this.config.apiUrl}/v1/messages/inbox`;
            this.logger.debug(`Sending message to Chat2Desk: ${endpoint}`);
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(endpoint, chat2deskMessage, {
                headers: {
                    Authorization: `Token ${this.config.apiToken}`,
                    'Content-Type': 'application/json',
                },
            }));
            return {
                success: true,
                messageId: response.data?.id || response.data?.message_id,
                details: response.data,
                provider: this.getName(),
            };
        }
        catch (error) {
            this.logger.error(`Failed to send message to Chat2Desk: ${error.message}`, error.stack);
            if (error.response) {
                this.logger.error(`Chat2Desk API error response: ${JSON.stringify(error.response.data, null, 2)}`);
                this.logger.error(`Status: ${error.response.status}`);
            }
            return {
                success: false,
                error: error.message,
                details: error.response?.data,
                provider: this.getName(),
            };
        }
    }
    getChannelId() {
        return this.config.channelId;
    }
};
exports.Chat2DeskProvider = Chat2DeskProvider;
exports.Chat2DeskProvider = Chat2DeskProvider = Chat2DeskProvider_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _a : Object, Object])
], Chat2DeskProvider);


/***/ }),

/***/ "./src/modules/messaging-gateway/providers/provider.factory.ts":
/*!*********************************************************************!*\
  !*** ./src/modules/messaging-gateway/providers/provider.factory.ts ***!
  \*********************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ProviderFactory_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProviderFactory = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const provider_type_enum_1 = __webpack_require__(/*! ../enums/provider-type.enum */ "./src/modules/messaging-gateway/enums/provider-type.enum.ts");
const chat2desk_provider_1 = __webpack_require__(/*! ./chat2desk/chat2desk.provider */ "./src/modules/messaging-gateway/providers/chat2desk/chat2desk.provider.ts");
let ProviderFactory = ProviderFactory_1 = class ProviderFactory {
    constructor(httpService, configService) {
        this.httpService = httpService;
        this.configService = configService;
        this.logger = new common_1.Logger(ProviderFactory_1.name);
    }
    createProvider(type) {
        this.logger.debug(`Creating provider: ${type}`);
        switch (type) {
            case provider_type_enum_1.ProviderType.CHAT2DESK:
                return new chat2desk_provider_1.Chat2DeskProvider(this.httpService, {
                    apiUrl: this.configService.get('messagingGateway.providers.chat2desk.apiUrl'),
                    apiToken: this.configService.get('messagingGateway.providers.chat2desk.apiToken'),
                    channelId: this.configService.get('messagingGateway.providers.chat2desk.channelId'),
                });
            default:
                throw new Error(`Unknown provider type: ${type}`);
        }
    }
    getEnabledProviders() {
        const enabledProviders = [];
        const providers = this.configService.get('messagingGateway.providers');
        if (!providers) {
            return enabledProviders;
        }
        Object.entries(providers).forEach(([key, config]) => {
            if (config?.enabled) {
                const providerType = key;
                if (Object.values(provider_type_enum_1.ProviderType).includes(providerType)) {
                    enabledProviders.push(providerType);
                }
            }
        });
        return enabledProviders;
    }
};
exports.ProviderFactory = ProviderFactory;
exports.ProviderFactory = ProviderFactory = ProviderFactory_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _a : Object, typeof (_b = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _b : Object])
], ProviderFactory);


/***/ }),

/***/ "./src/modules/sender/enums/content-type.enum.ts":
/*!*******************************************************!*\
  !*** ./src/modules/sender/enums/content-type.enum.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ContentType = void 0;
var ContentType;
(function (ContentType) {
    ContentType["TEXT"] = "text";
    ContentType["IMAGE"] = "image";
    ContentType["VIDEO"] = "video";
    ContentType["AUDIO"] = "audio";
    ContentType["DOCUMENT"] = "document";
    ContentType["LOCATION"] = "location";
})(ContentType || (exports.ContentType = ContentType = {}));


/***/ }),

/***/ "./src/modules/sender/enums/platform-type.enum.ts":
/*!********************************************************!*\
  !*** ./src/modules/sender/enums/platform-type.enum.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PlatformType = void 0;
var PlatformType;
(function (PlatformType) {
    PlatformType["TIKTOK"] = "tiktok";
})(PlatformType || (exports.PlatformType = PlatformType = {}));


/***/ }),

/***/ "./src/modules/sender/platform.factory.ts":
/*!************************************************!*\
  !*** ./src/modules/sender/platform.factory.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var PlatformFactory_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PlatformFactory = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const platform_type_enum_1 = __webpack_require__(/*! ./enums/platform-type.enum */ "./src/modules/sender/enums/platform-type.enum.ts");
const tiktok_sender_platform_1 = __webpack_require__(/*! ./tiktok/tiktok-sender.platform */ "./src/modules/sender/tiktok/tiktok-sender.platform.ts");
const tiktok_auth_service_1 = __webpack_require__(/*! ./tiktok/tiktok-auth.service */ "./src/modules/sender/tiktok/tiktok-auth.service.ts");
let PlatformFactory = PlatformFactory_1 = class PlatformFactory {
    constructor(httpService, configService) {
        this.httpService = httpService;
        this.configService = configService;
        this.logger = new common_1.Logger(PlatformFactory_1.name);
    }
    createPlatform(type) {
        this.logger.debug(`Creating sender platform: ${type}`);
        switch (type) {
            case platform_type_enum_1.PlatformType.TIKTOK:
                const tiktokAuthService = new tiktok_auth_service_1.TikTokAuthService(this.configService, this.httpService);
                return new tiktok_sender_platform_1.TikTokSenderPlatform(this.httpService, tiktokAuthService, {
                    businessApiUrl: this.configService.get('sender.platforms.tiktok.businessApiUrl'),
                    messagingApiVersion: this.configService.get('sender.platforms.tiktok.messagingApiVersion'),
                });
            default:
                throw new Error(`Unknown sender platform type: ${type}`);
        }
    }
    getEnabledPlatforms() {
        const enabledPlatforms = [];
        const platforms = this.configService.get('sender.platforms');
        if (!platforms) {
            return enabledPlatforms;
        }
        Object.entries(platforms).forEach(([key, config]) => {
            if (config?.enabled) {
                const platformType = key;
                if (Object.values(platform_type_enum_1.PlatformType).includes(platformType)) {
                    enabledPlatforms.push(platformType);
                }
            }
        });
        return enabledPlatforms;
    }
};
exports.PlatformFactory = PlatformFactory;
exports.PlatformFactory = PlatformFactory = PlatformFactory_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _a : Object, typeof (_b = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _b : Object])
], PlatformFactory);


/***/ }),

/***/ "./src/modules/sender/sender.module.ts":
/*!*********************************************!*\
  !*** ./src/modules/sender/sender.module.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SenderModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const sender_service_1 = __webpack_require__(/*! ./sender.service */ "./src/modules/sender/sender.service.ts");
const platform_factory_1 = __webpack_require__(/*! ./platform.factory */ "./src/modules/sender/platform.factory.ts");
let SenderModule = class SenderModule {
};
exports.SenderModule = SenderModule;
exports.SenderModule = SenderModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule],
        providers: [sender_service_1.SenderService, platform_factory_1.PlatformFactory],
        exports: [sender_service_1.SenderService, platform_factory_1.PlatformFactory],
    })
], SenderModule);


/***/ }),

/***/ "./src/modules/sender/sender.service.ts":
/*!**********************************************!*\
  !*** ./src/modules/sender/sender.service.ts ***!
  \**********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var SenderService_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SenderService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const platform_factory_1 = __webpack_require__(/*! ./platform.factory */ "./src/modules/sender/platform.factory.ts");
const platform_type_enum_1 = __webpack_require__(/*! ./enums/platform-type.enum */ "./src/modules/sender/enums/platform-type.enum.ts");
let SenderService = SenderService_1 = class SenderService {
    constructor(platformFactory, configService) {
        this.platformFactory = platformFactory;
        this.configService = configService;
        this.logger = new common_1.Logger(SenderService_1.name);
        this.platforms = new Map();
        this.defaultPlatform =
            this.configService.get('sender.defaultPlatform') || platform_type_enum_1.PlatformType.TIKTOK;
        this.initializePlatforms();
    }
    initializePlatforms() {
        const enabledPlatforms = this.platformFactory.getEnabledPlatforms();
        this.logger.log(`Initializing ${enabledPlatforms.length} sender platforms`);
        enabledPlatforms.forEach((platformType) => {
            try {
                const platform = this.platformFactory.createPlatform(platformType);
                if (platform.isConfigured()) {
                    this.platforms.set(platformType, platform);
                    this.logger.log(`Sender platform ${platformType} initialized and configured`);
                }
                else {
                    this.logger.warn(`Sender platform ${platformType} is enabled but not properly configured. Missing: ${platform.getRequiredConfig().join(', ')}`);
                }
            }
            catch (error) {
                this.logger.error(`Failed to initialize sender platform ${platformType}: ${error.message}`);
            }
        });
        if (this.platforms.size === 0) {
            this.logger.warn('No sender platforms are configured. Messages cannot be sent.');
        }
    }
    async send(message) {
        return this.sendTo(message, this.defaultPlatform);
    }
    async sendTo(message, platformType) {
        const platform = this.platforms.get(platformType);
        if (!platform) {
            const error = `Sender platform ${platformType} is not available or not configured`;
            this.logger.error(error);
            return {
                success: false,
                error,
                platform: platformType,
            };
        }
        try {
            this.logger.log(`Sending message via ${platformType} to ${message.recipientId}`);
            return await platform.send(message);
        }
        catch (error) {
            this.logger.error(`Failed to send via ${platformType}: ${error.message}`, error.stack);
            return {
                success: false,
                error: error.message,
                platform: platformType,
            };
        }
    }
    async sendMultiple(message, platformTypes) {
        const targets = platformTypes || Array.from(this.platforms.keys());
        this.logger.log(`Sending message to ${targets.length} platforms: ${targets.join(', ')}`);
        const promises = targets.map((type) => this.sendTo(message, type));
        return Promise.all(promises);
    }
    getPlatform(platformType) {
        return this.platforms.get(platformType);
    }
    isPlatformAvailable(platformType) {
        return this.platforms.has(platformType);
    }
    getAvailablePlatforms() {
        return Array.from(this.platforms.keys());
    }
    getDefaultPlatform() {
        return this.defaultPlatform;
    }
    hasPlatforms() {
        return this.platforms.size > 0;
    }
};
exports.SenderService = SenderService;
exports.SenderService = SenderService = SenderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof platform_factory_1.PlatformFactory !== "undefined" && platform_factory_1.PlatformFactory) === "function" ? _a : Object, typeof (_b = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _b : Object])
], SenderService);


/***/ }),

/***/ "./src/modules/sender/tiktok/controllers/tiktok-auth.controller.ts":
/*!*************************************************************************!*\
  !*** ./src/modules/sender/tiktok/controllers/tiktok-auth.controller.ts ***!
  \*************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var TiktokAuthController_1;
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TiktokAuthController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const express_1 = __webpack_require__(/*! express */ "express");
const tiktok_auth_service_1 = __webpack_require__(/*! ../tiktok-auth.service */ "./src/modules/sender/tiktok/tiktok-auth.service.ts");
const business_auth_dto_1 = __webpack_require__(/*! ../dto/auth/business-auth.dto */ "./src/modules/sender/tiktok/dto/auth/business-auth.dto.ts");
const public_decorator_1 = __webpack_require__(/*! ../../../../common/decorators/public.decorator */ "./src/common/decorators/public.decorator.ts");
let TiktokAuthController = TiktokAuthController_1 = class TiktokAuthController {
    constructor(authService) {
        this.authService = authService;
        this.logger = new common_1.Logger(TiktokAuthController_1.name);
    }
    async initiateAuth(res) {
        this.logger.log('Initiating TikTok Business API OAuth flow');
        const authUrl = this.authService.getAuthorizationUrl();
        this.logger.debug(`Generated Business API auth URL: ${authUrl}`);
        return res.redirect(authUrl);
    }
    async handleCallback(callbackDto, res) {
        if (callbackDto.error) {
            this.logger.error(`Authorization error: ${callbackDto.error} - ${callbackDto.error_description}`);
            return res.status(common_1.HttpStatus.BAD_REQUEST).json({
                success: false,
                error: callbackDto.error,
                message: callbackDto.error_description || 'Authorization failed',
            });
        }
        const authCode = callbackDto.code || callbackDto.auth_code;
        if (!authCode) {
            return res.status(common_1.HttpStatus.BAD_REQUEST).json({
                success: false,
                error: 'missing_auth_code',
                message: 'Authorization code is required',
            });
        }
        try {
            const tokenData = await this.authService.exchangeCodeForToken(authCode);
            this.logger.debug(`Token data: ${JSON.stringify(tokenData, null, 2)}`);
            const response = {
                success: true,
                message: 'Authorization successful - Business Messaging API ready',
                data: tokenData,
            };
            console.log(JSON.stringify(response, null, 2));
            this.authService.storeAccessToken(tokenData.access_token, tokenData.expires_in);
            return res.status(common_1.HttpStatus.OK).json(response);
        }
        catch (error) {
            this.logger.error(`Failed to exchange code for token: ${error.message}`, error.stack);
            return res.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({
                success: false,
                error: 'token_exchange_failed',
                message: 'Failed to complete authorization process',
                details: error.message,
            });
        }
    }
};
exports.TiktokAuthController = TiktokAuthController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Initiate TikTok Business API OAuth flow',
        description: 'Redirects user to TikTok Business API authorization page',
    }),
    (0, swagger_1.ApiResponse)({
        status: 302,
        description: 'Redirects to TikTok Business API authorization URL',
    }),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], TiktokAuthController.prototype, "initiateAuth", null);
__decorate([
    (0, common_1.Get)('callback'),
    (0, swagger_1.ApiOperation)({
        summary: 'TikTok Business API OAuth callback',
        description: 'Handles the callback from TikTok Business API after user authorization',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully processed authorization',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Missing or invalid parameters',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error - Failed to exchange token',
    }),
    (0, swagger_1.ApiQuery)({ name: 'auth_code', description: 'Authorization code from TikTok Business API' }),
    (0, swagger_1.ApiQuery)({ name: 'state', required: false, description: 'State parameter for CSRF protection' }),
    (0, swagger_1.ApiQuery)({ name: 'error', required: false, description: 'Error code if authorization failed' }),
    (0, swagger_1.ApiQuery)({ name: 'error_description', required: false, description: 'Error description' }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof business_auth_dto_1.BusinessAuthCallbackDto !== "undefined" && business_auth_dto_1.BusinessAuthCallbackDto) === "function" ? _c : Object, typeof (_d = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], TiktokAuthController.prototype, "handleCallback", null);
exports.TiktokAuthController = TiktokAuthController = TiktokAuthController_1 = __decorate([
    (0, swagger_1.ApiTags)('tiktok-auth'),
    (0, common_1.Controller)('tiktok'),
    (0, public_decorator_1.Public)(),
    __metadata("design:paramtypes", [typeof (_a = typeof tiktok_auth_service_1.TikTokAuthService !== "undefined" && tiktok_auth_service_1.TikTokAuthService) === "function" ? _a : Object])
], TiktokAuthController);


/***/ }),

/***/ "./src/modules/sender/tiktok/controllers/tiktok-messaging.controller.ts":
/*!******************************************************************************!*\
  !*** ./src/modules/sender/tiktok/controllers/tiktok-messaging.controller.ts ***!
  \******************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var TiktokMessagingController_1;
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TiktokMessagingController = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const express_1 = __webpack_require__(/*! express */ "express");
const message_webhook_dto_1 = __webpack_require__(/*! ../dto/webhook/message-webhook.dto */ "./src/modules/sender/tiktok/dto/webhook/message-webhook.dto.ts");
const webhook_response_dto_1 = __webpack_require__(/*! ../dto/webhook/webhook-response.dto */ "./src/modules/sender/tiktok/dto/webhook/webhook-response.dto.ts");
const send_message_dto_1 = __webpack_require__(/*! ../dto/webhook/send-message.dto */ "./src/modules/sender/tiktok/dto/webhook/send-message.dto.ts");
const public_decorator_1 = __webpack_require__(/*! ../../../../common/decorators/public.decorator */ "./src/common/decorators/public.decorator.ts");
const api_key_auth_decorator_1 = __webpack_require__(/*! ../../../../common/decorators/api-key-auth.decorator */ "./src/common/decorators/api-key-auth.decorator.ts");
const messaging_gateway_service_1 = __webpack_require__(/*! ../../../messaging-gateway/messaging-gateway.service */ "./src/modules/messaging-gateway/messaging-gateway.service.ts");
const tiktok_to_generic_mapper_1 = __webpack_require__(/*! ../../../messaging-gateway/mappers/tiktok-to-generic.mapper */ "./src/modules/messaging-gateway/mappers/tiktok-to-generic.mapper.ts");
const provider_type_enum_1 = __webpack_require__(/*! ../../../messaging-gateway/enums/provider-type.enum */ "./src/modules/messaging-gateway/enums/provider-type.enum.ts");
const sender_service_1 = __webpack_require__(/*! ../../sender.service */ "./src/modules/sender/sender.service.ts");
const platform_type_enum_1 = __webpack_require__(/*! ../../enums/platform-type.enum */ "./src/modules/sender/enums/platform-type.enum.ts");
const content_type_enum_1 = __webpack_require__(/*! ../../enums/content-type.enum */ "./src/modules/sender/enums/content-type.enum.ts");
let TiktokMessagingController = TiktokMessagingController_1 = class TiktokMessagingController {
    constructor(messagingGateway, sender) {
        this.messagingGateway = messagingGateway;
        this.sender = sender;
        this.logger = new common_1.Logger(TiktokMessagingController_1.name);
        this.tiktokMapper = new tiktok_to_generic_mapper_1.TikTokToGenericMapper();
    }
    async handleIncomingMessage(webhookData, res) {
        try {
            const { message } = webhookData;
            if (!this.messagingGateway.hasProviders()) {
                const response = {
                    success: true,
                    message: 'Message received (No messaging providers configured)',
                    message_id: message.message_id,
                };
                return res.status(common_1.HttpStatus.BAD_REQUEST).json(response);
            }
            const chat2deskProvider = this.messagingGateway.getProvider(provider_type_enum_1.ProviderType.CHAT2DESK);
            const channelId = chat2deskProvider?.getChannelId() || '1';
            const genericMessage = this.tiktokMapper.toGeneric(webhookData, channelId);
            const result = await this.messagingGateway.send(genericMessage);
            if (!result.success) {
                this.logger.error(`Failed to forward message: ${result.error}`);
                return res.status(common_1.HttpStatus.BAD_GATEWAY).json({
                    success: false,
                    message: 'Failed to forward message',
                    error: result.error,
                    details: result.details,
                });
            }
            this.logger.log(`Message successfully forwarded via ${result.provider}: ${result.messageId}`);
            const response = {
                success: true,
                message: `Message received and forwarded via ${result.provider}`,
                message_id: message.message_id,
            };
            return res.status(common_1.HttpStatus.OK).json(response);
        }
        catch (error) {
            this.logger.error(`Failed to process incoming message: ${error.message}`, error.stack);
            return res.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: 'Failed to process message',
                error: error.message,
            });
        }
    }
    async sendMessage(sendMessageDto, res) {
        try {
            const outboundMessage = {
                platform: platform_type_enum_1.PlatformType.TIKTOK,
                recipientId: sendMessageDto.recipient,
                conversationId: sendMessageDto.recipient,
                contentType: this.mapMessageType(sendMessageDto.message_type),
                content: {
                    text: sendMessageDto.text.body,
                },
                metadata: {
                    businessId: sendMessageDto.business_id,
                    recipientType: sendMessageDto.recipient_type,
                },
            };
            const result = await this.sender.send(outboundMessage);
            if (!result.success) {
                const statusCode = result.error?.includes('No valid access token')
                    ? common_1.HttpStatus.UNAUTHORIZED
                    : common_1.HttpStatus.BAD_GATEWAY;
                return res.status(statusCode).json({
                    success: false,
                    message: 'Failed to send message',
                    error: result.error,
                    details: result.details,
                });
            }
            return res.status(common_1.HttpStatus.OK).json({
                success: true,
                message: 'Message sent successfully',
                message_id: result.messageId,
                timestamp: result.timestamp,
            });
        }
        catch (error) {
            this.logger.error(`Failed to send message: ${error.message}`, error.stack);
            return res.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: 'Failed to send message',
                error: error.message,
            });
        }
    }
    mapMessageType(messageType) {
        const mapping = {
            TEXT: content_type_enum_1.ContentType.TEXT,
            IMAGE: content_type_enum_1.ContentType.IMAGE,
            VIDEO: content_type_enum_1.ContentType.VIDEO,
            AUDIO: content_type_enum_1.ContentType.AUDIO,
            DOCUMENT: content_type_enum_1.ContentType.DOCUMENT,
            LOCATION: content_type_enum_1.ContentType.LOCATION,
        };
        return mapping[messageType.toUpperCase()] || content_type_enum_1.ContentType.TEXT;
    }
};
exports.TiktokMessagingController = TiktokMessagingController;
__decorate([
    (0, common_1.Post)('inbox'),
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({
        summary: 'TikTok Business Messaging Webhook',
        description: 'Receives incoming messages from TikTok Business Messaging API webhook and forwards to messaging gateway',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Message received and processed successfully',
        type: webhook_response_dto_1.WebhookResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid message format',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof message_webhook_dto_1.MessageWebhookDto !== "undefined" && message_webhook_dto_1.MessageWebhookDto) === "function" ? _c : Object, typeof (_d = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], TiktokMessagingController.prototype, "handleIncomingMessage", null);
__decorate([
    (0, common_1.Post)('send'),
    (0, api_key_auth_decorator_1.ApiKeyAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Send message to TikTok user',
        description: 'Sends a message to a TikTok user via Business Messaging API. Requires valid API Key in X-API-Key header.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Message sent successfully',
        type: send_message_dto_1.SendMessageResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - Invalid message data',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized - Missing or invalid API Key / No valid access token',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error - Failed to send message',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof send_message_dto_1.SendMessageDto !== "undefined" && send_message_dto_1.SendMessageDto) === "function" ? _e : Object, typeof (_f = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _f : Object]),
    __metadata("design:returntype", Promise)
], TiktokMessagingController.prototype, "sendMessage", null);
exports.TiktokMessagingController = TiktokMessagingController = TiktokMessagingController_1 = __decorate([
    (0, swagger_1.ApiTags)('tiktok-messages'),
    (0, common_1.Controller)('tiktok/messages'),
    __metadata("design:paramtypes", [typeof (_a = typeof messaging_gateway_service_1.MessagingGatewayService !== "undefined" && messaging_gateway_service_1.MessagingGatewayService) === "function" ? _a : Object, typeof (_b = typeof sender_service_1.SenderService !== "undefined" && sender_service_1.SenderService) === "function" ? _b : Object])
], TiktokMessagingController);


/***/ }),

/***/ "./src/modules/sender/tiktok/dto/auth/business-auth.dto.ts":
/*!*****************************************************************!*\
  !*** ./src/modules/sender/tiktok/dto/auth/business-auth.dto.ts ***!
  \*****************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthErrorResponseDto = exports.AuthSuccessResponseDto = exports.TokenDataDto = exports.BusinessAuthCallbackDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class BusinessAuthCallbackDto {
}
exports.BusinessAuthCallbackDto = BusinessAuthCallbackDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Authorization code', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BusinessAuthCallbackDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'TikTok Business API authorization code (alternative format)',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BusinessAuthCallbackDto.prototype, "auth_code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'State for CSRF protection', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BusinessAuthCallbackDto.prototype, "state", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Error code if authorization fails', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BusinessAuthCallbackDto.prototype, "error", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Error description', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BusinessAuthCallbackDto.prototype, "error_description", void 0);
class TokenDataDto {
}
exports.TokenDataDto = TokenDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Access token for API requests',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TokenDataDto.prototype, "access_token", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Token expiration time in seconds', example: 86400 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TokenDataDto.prototype, "expires_in", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Scope permissions granted',
        type: [Number],
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], TokenDataDto.prototype, "scope", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Token type', example: 'Bearer' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TokenDataDto.prototype, "token_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of advertiser IDs associated with the account',
        type: [String],
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], TokenDataDto.prototype, "advertiser_ids", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Refresh token for obtaining new access tokens', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TokenDataDto.prototype, "refresh_token", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Refresh token expiration time in seconds', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], TokenDataDto.prototype, "refresh_token_expires_in", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User open ID', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TokenDataDto.prototype, "open_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Single advertiser ID (if only one)', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TokenDataDto.prototype, "advertiser_id", void 0);
class AuthSuccessResponseDto {
}
exports.AuthSuccessResponseDto = AuthSuccessResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Indicates if the authorization was successful', example: true }),
    __metadata("design:type", Boolean)
], AuthSuccessResponseDto.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Success message',
        example: 'Authorization successful - Business Messaging API ready',
    }),
    __metadata("design:type", String)
], AuthSuccessResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Token data and API credentials', type: TokenDataDto }),
    __metadata("design:type", TokenDataDto)
], AuthSuccessResponseDto.prototype, "data", void 0);
class AuthErrorResponseDto {
}
exports.AuthErrorResponseDto = AuthErrorResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Indicates authorization failed', example: false }),
    __metadata("design:type", Boolean)
], AuthErrorResponseDto.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Error code', example: 'token_exchange_failed' }),
    __metadata("design:type", String)
], AuthErrorResponseDto.prototype, "error", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Error message',
        example: 'Failed to complete authorization process',
    }),
    __metadata("design:type", String)
], AuthErrorResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Additional error details', required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AuthErrorResponseDto.prototype, "details", void 0);


/***/ }),

/***/ "./src/modules/sender/tiktok/dto/webhook/message-webhook.dto.ts":
/*!**********************************************************************!*\
  !*** ./src/modules/sender/tiktok/dto/webhook/message-webhook.dto.ts ***!
  \**********************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MessageWebhookDto = void 0;
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const class_transformer_1 = __webpack_require__(/*! class-transformer */ "class-transformer");
class SenderDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user_test' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SenderDto.prototype, "user_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'testuser' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SenderDto.prototype, "username", void 0);
class ContentDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'text' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContentDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Hola, este es un mensaje de prueba 2' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContentDto.prototype, "text", void 0);
class MessageDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'msg_test_123' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MessageDto.prototype, "message_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'conv_test_123' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MessageDto.prototype, "conversation_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: SenderDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => SenderDto),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", SenderDto)
], MessageDto.prototype, "sender", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ContentDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => ContentDto),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", ContentDto)
], MessageDto.prototype, "content", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1640000000 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MessageDto.prototype, "created_at", void 0);
class MessageWebhookDto {
}
exports.MessageWebhookDto = MessageWebhookDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'message.received' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MessageWebhookDto.prototype, "event_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1640000000 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MessageWebhookDto.prototype, "timestamp", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: MessageDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => MessageDto),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", MessageDto)
], MessageWebhookDto.prototype, "message", void 0);


/***/ }),

/***/ "./src/modules/sender/tiktok/dto/webhook/send-message.dto.ts":
/*!*******************************************************************!*\
  !*** ./src/modules/sender/tiktok/dto/webhook/send-message.dto.ts ***!
  \*******************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.SendMessageResponseDto = exports.SendMessageDto = void 0;
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
const class_transformer_1 = __webpack_require__(/*! class-transformer */ "class-transformer");
class TextDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Text body of the message',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TextDto.prototype, "body", void 0);
class SendMessageDto {
}
exports.SendMessageDto = SendMessageDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '7123456789012345678',
        description: 'The TikTok Business ID',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SendMessageDto.prototype, "business_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'CONVERSATION',
        description: 'Type of recipient (CONVERSATION)',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SendMessageDto.prototype, "recipient_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'conv_test_123',
        description: 'The conversation ID or recipient identifier',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SendMessageDto.prototype, "recipient", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'TEXT',
        description: 'Type of message (TEXT, IMAGE, VIDEO, etc.)',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SendMessageDto.prototype, "message_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: TextDto,
        description: 'The text content of the message',
    }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => TextDto),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", TextDto)
], SendMessageDto.prototype, "text", void 0);
class SendMessageResponseDto {
}
exports.SendMessageResponseDto = SendMessageResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], SendMessageResponseDto.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Message sent successfully' }),
    __metadata("design:type", String)
], SendMessageResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'msg_sent_123' }),
    __metadata("design:type", String)
], SendMessageResponseDto.prototype, "message_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1640000000 }),
    __metadata("design:type", Number)
], SendMessageResponseDto.prototype, "timestamp", void 0);


/***/ }),

/***/ "./src/modules/sender/tiktok/dto/webhook/webhook-response.dto.ts":
/*!***********************************************************************!*\
  !*** ./src/modules/sender/tiktok/dto/webhook/webhook-response.dto.ts ***!
  \***********************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WebhookResponseDto = void 0;
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
class WebhookResponseDto {
}
exports.WebhookResponseDto = WebhookResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], WebhookResponseDto.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Message received successfully' }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'msg_test_123' }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "message_id", void 0);


/***/ }),

/***/ "./src/modules/sender/tiktok/tiktok-auth.service.ts":
/*!**********************************************************!*\
  !*** ./src/modules/sender/tiktok/tiktok-auth.service.ts ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TikTokAuthService_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TikTokAuthService = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
const crypto_1 = __webpack_require__(/*! crypto */ "crypto");
let TikTokAuthService = TikTokAuthService_1 = class TikTokAuthService {
    constructor(configService, httpService) {
        this.configService = configService;
        this.httpService = httpService;
        this.logger = new common_1.Logger(TikTokAuthService_1.name);
        this.accessTokens = new Map();
        this.clientKey = this.configService.get('sender.platforms.tiktok.clientKey');
        this.clientSecret = this.configService.get('sender.platforms.tiktok.clientSecret');
        this.redirectUri = this.configService.get('sender.platforms.tiktok.redirectUri');
        this.authUrl = this.configService.get('sender.platforms.tiktok.authUrl');
        this.tokenUrl = this.configService.get('sender.platforms.tiktok.tokenUrl');
        this.webhookSecret = this.configService.get('sender.platforms.tiktok.webhookSecret');
        this.webhookVerifyToken = this.configService.get('sender.platforms.tiktok.webhookVerifyToken');
    }
    getAuthorizationUrl() {
        const state = this.generateState();
        const params = new URLSearchParams({
            app_id: this.clientKey,
            state: state,
            redirect_uri: this.redirectUri,
        });
        return `${this.authUrl}?${params.toString()}`;
    }
    async getAccessToken() {
        const cached = this.accessTokens.get('default');
        if (cached && cached.expiresAt > Date.now()) {
            return cached.token;
        }
        throw new common_1.UnauthorizedException('No valid access token available. Please authenticate first.');
    }
    async exchangeCodeForToken(authCode) {
        try {
            const requestBody = {
                app_id: this.clientKey,
                secret: this.clientSecret,
                auth_code: authCode,
                grant_type: 'authorization_code',
            };
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(this.tokenUrl, requestBody, {
                headers: { 'Content-Type': 'application/json' },
            }));
            if (response.data.code !== undefined && response.data.code !== 0) {
                const errorMsg = response.data.message || 'Unknown error';
                throw new Error(`TikTok API error: ${errorMsg} (code: ${response.data.code})`);
            }
            const tokenData = response.data.data || response.data;
            if (!tokenData.access_token) {
                throw new Error('No access token received');
            }
            this.storeAccessToken(tokenData.access_token, tokenData.expires_in || 86400);
            return {
                access_token: tokenData.access_token,
                expires_in: tokenData.expires_in,
                refresh_token: tokenData.refresh_token,
                open_id: tokenData.open_id,
            };
        }
        catch (error) {
            this.logger.error(`Failed to exchange code for token: ${error.message}`, error.stack);
            throw error;
        }
    }
    storeAccessToken(token, expiresIn) {
        const expiresAt = Date.now() + expiresIn * 1000;
        this.accessTokens.set('default', { token, expiresAt });
        this.logger.log('Access token stored successfully');
    }
    hasValidToken() {
        const cached = this.accessTokens.get('default');
        return !!(cached && cached.expiresAt > Date.now());
    }
    clearTokens() {
        this.accessTokens.clear();
    }
    validateWebhookSignature(signature, body) {
        if (!this.webhookSecret) {
            this.logger.warn('Webhook secret not configured, skipping signature validation');
            return true;
        }
        try {
            const hmac = (0, crypto_1.createHmac)('sha256', this.webhookSecret);
            const calculatedSignature = hmac.update(body).digest('hex');
            const isValid = signature === calculatedSignature;
            if (!isValid) {
                this.logger.warn('Webhook signature validation failed');
            }
            return isValid;
        }
        catch (error) {
            this.logger.error(`Error validating webhook signature: ${error.message}`);
            return false;
        }
    }
    validateVerifyToken(token) {
        if (!this.webhookVerifyToken) {
            this.logger.warn('Webhook verify token not configured');
            return false;
        }
        return token === this.webhookVerifyToken;
    }
    generateState() {
        return (0, crypto_1.randomBytes)(16).toString('hex');
    }
};
exports.TikTokAuthService = TikTokAuthService;
exports.TikTokAuthService = TikTokAuthService = TikTokAuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object, typeof (_b = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _b : Object])
], TikTokAuthService);


/***/ }),

/***/ "./src/modules/sender/tiktok/tiktok-sender.platform.ts":
/*!*************************************************************!*\
  !*** ./src/modules/sender/tiktok/tiktok-sender.platform.ts ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TikTokSenderPlatform_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TikTokSenderPlatform = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const rxjs_1 = __webpack_require__(/*! rxjs */ "rxjs");
const tiktok_auth_service_1 = __webpack_require__(/*! ./tiktok-auth.service */ "./src/modules/sender/tiktok/tiktok-auth.service.ts");
const platform_type_enum_1 = __webpack_require__(/*! ../enums/platform-type.enum */ "./src/modules/sender/enums/platform-type.enum.ts");
const content_type_enum_1 = __webpack_require__(/*! ../enums/content-type.enum */ "./src/modules/sender/enums/content-type.enum.ts");
let TikTokSenderPlatform = TikTokSenderPlatform_1 = class TikTokSenderPlatform {
    constructor(httpService, authService, config) {
        this.httpService = httpService;
        this.authService = authService;
        this.logger = new common_1.Logger(TikTokSenderPlatform_1.name);
        this.config = config;
    }
    getName() {
        return platform_type_enum_1.PlatformType.TIKTOK;
    }
    getRequiredConfig() {
        return ['businessApiUrl', 'messagingApiVersion', 'clientKey', 'clientSecret'];
    }
    isConfigured() {
        return !!(this.config.businessApiUrl && this.config.messagingApiVersion);
    }
    async send(message) {
        try {
            const accessToken = await this.authService.getAccessToken();
            const endpoint = `${this.config.businessApiUrl}/open_api/${this.config.messagingApiVersion}/business/message/send/`;
            const tiktokPayload = this.buildTikTokPayload(message);
            this.logger.debug(`Sending message to TikTok: ${endpoint}`);
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(endpoint, tiktokPayload, {
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Token': accessToken,
                },
            }));
            if (response.data.code !== undefined && response.data.code !== 0) {
                const errorMsg = response.data.message || 'Unknown error';
                throw new Error(`TikTok API error: ${errorMsg} (code: ${response.data.code})`);
            }
            const messageData = response.data.data || response.data;
            return {
                success: true,
                messageId: messageData.message_id || `msg_${Date.now()}`,
                platform: this.getName(),
                timestamp: Math.floor(Date.now() / 1000),
                details: messageData,
            };
        }
        catch (error) {
            this.logger.error(`Failed to send message to TikTok: ${error.message}`, error.stack);
            if (error.response) {
                this.logger.error(`TikTok API error response: ${JSON.stringify(error.response.data, null, 2)}`);
                this.logger.error(`Status: ${error.response.status}`);
            }
            return {
                success: false,
                error: error.message,
                details: error.response?.data,
                platform: this.getName(),
            };
        }
    }
    buildTikTokPayload(message) {
        const payload = {
            business_id: message.metadata?.businessId,
            recipient_type: 'CONVERSATION',
            recipient: message.conversationId || message.recipientId,
            message_type: this.mapContentType(message.contentType),
        };
        if (message.content.text) {
            payload.text = { body: message.content.text };
        }
        if (message.content.mediaUrl) {
            payload.media = {
                url: message.content.mediaUrl,
                caption: message.content.caption,
            };
        }
        if (message.content.location) {
            payload.location = message.content.location;
        }
        return payload;
    }
    mapContentType(contentType) {
        const mapping = {
            [content_type_enum_1.ContentType.TEXT]: 'TEXT',
            [content_type_enum_1.ContentType.IMAGE]: 'IMAGE',
            [content_type_enum_1.ContentType.VIDEO]: 'VIDEO',
            [content_type_enum_1.ContentType.AUDIO]: 'AUDIO',
            [content_type_enum_1.ContentType.DOCUMENT]: 'DOCUMENT',
            [content_type_enum_1.ContentType.LOCATION]: 'LOCATION',
        };
        return mapping[contentType] || 'TEXT';
    }
};
exports.TikTokSenderPlatform = TikTokSenderPlatform;
exports.TikTokSenderPlatform = TikTokSenderPlatform = TikTokSenderPlatform_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _a : Object, typeof (_b = typeof tiktok_auth_service_1.TikTokAuthService !== "undefined" && tiktok_auth_service_1.TikTokAuthService) === "function" ? _b : Object, Object])
], TikTokSenderPlatform);


/***/ }),

/***/ "./src/modules/sender/tiktok/tiktok.module.ts":
/*!****************************************************!*\
  !*** ./src/modules/sender/tiktok/tiktok.module.ts ***!
  \****************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TiktokModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const axios_1 = __webpack_require__(/*! @nestjs/axios */ "@nestjs/axios");
const tiktok_auth_controller_1 = __webpack_require__(/*! ./controllers/tiktok-auth.controller */ "./src/modules/sender/tiktok/controllers/tiktok-auth.controller.ts");
const tiktok_messaging_controller_1 = __webpack_require__(/*! ./controllers/tiktok-messaging.controller */ "./src/modules/sender/tiktok/controllers/tiktok-messaging.controller.ts");
const tiktok_auth_service_1 = __webpack_require__(/*! ./tiktok-auth.service */ "./src/modules/sender/tiktok/tiktok-auth.service.ts");
const api_key_guard_1 = __webpack_require__(/*! ../../../common/guards/api-key.guard */ "./src/common/guards/api-key.guard.ts");
const messaging_gateway_module_1 = __webpack_require__(/*! ../../messaging-gateway/messaging-gateway.module */ "./src/modules/messaging-gateway/messaging-gateway.module.ts");
const sender_module_1 = __webpack_require__(/*! ../sender.module */ "./src/modules/sender/sender.module.ts");
let TiktokModule = class TiktokModule {
};
exports.TiktokModule = TiktokModule;
exports.TiktokModule = TiktokModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule, messaging_gateway_module_1.MessagingGatewayModule, sender_module_1.SenderModule],
        controllers: [tiktok_auth_controller_1.TiktokAuthController, tiktok_messaging_controller_1.TiktokMessagingController],
        providers: [tiktok_auth_service_1.TikTokAuthService, api_key_guard_1.ApiKeyGuard],
        exports: [tiktok_auth_service_1.TikTokAuthService],
    })
], TiktokModule);


/***/ }),

/***/ "@nestjs/axios":
/*!********************************!*\
  !*** external "@nestjs/axios" ***!
  \********************************/
/***/ ((module) => {

module.exports = require("@nestjs/axios");

/***/ }),

/***/ "@nestjs/common":
/*!*********************************!*\
  !*** external "@nestjs/common" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),

/***/ "@nestjs/config":
/*!*********************************!*\
  !*** external "@nestjs/config" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/config");

/***/ }),

/***/ "@nestjs/core":
/*!*******************************!*\
  !*** external "@nestjs/core" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),

/***/ "@nestjs/swagger":
/*!**********************************!*\
  !*** external "@nestjs/swagger" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("@nestjs/swagger");

/***/ }),

/***/ "@nestjs/typeorm":
/*!**********************************!*\
  !*** external "@nestjs/typeorm" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("@nestjs/typeorm");

/***/ }),

/***/ "class-transformer":
/*!************************************!*\
  !*** external "class-transformer" ***!
  \************************************/
/***/ ((module) => {

module.exports = require("class-transformer");

/***/ }),

/***/ "class-validator":
/*!**********************************!*\
  !*** external "class-validator" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("class-validator");

/***/ }),

/***/ "express":
/*!**************************!*\
  !*** external "express" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("express");

/***/ }),

/***/ "rxjs":
/*!***********************!*\
  !*** external "rxjs" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("rxjs");

/***/ }),

/***/ "typeorm":
/*!**************************!*\
  !*** external "typeorm" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("typeorm");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const config_1 = __webpack_require__(/*! @nestjs/config */ "@nestjs/config");
const swagger_1 = __webpack_require__(/*! @nestjs/swagger */ "@nestjs/swagger");
const app_module_1 = __webpack_require__(/*! ./app.module */ "./src/app.module.ts");
async function bootstrap() {
    const logger = new common_1.Logger('Bootstrap');
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        logger: ['error', 'warn', 'log', 'debug', 'verbose'],
    });
    const configService = app.get(config_1.ConfigService);
    const port = configService.get('PORT', 3000);
    const appName = configService.get('APP_NAME', 'TikTok Webhook');
    app.setGlobalPrefix('api');
    app.enableCors({
        origin: '*',
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle(appName)
        .setDescription('TikTok Authorization Webhook API Documentation')
        .setVersion('1.0')
        .addTag('tiktok')
        .addBearerAuth()
        .addApiKey({
        type: 'apiKey',
        name: 'X-API-Key',
        in: 'header',
        description: 'API Key for authentication. Use your configured API_KEY from environment variables.',
    }, 'X-API-Key')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    await app.listen(port);
    logger.log(`🚀 Application is running on: http://localhost:${port}/api`);
    logger.log(`📚 Swagger documentation: http://localhost:${port}/api/docs`);
    logger.log(`🔗 Ready for ngrok tunnel!`);
}
bootstrap();

})();

/******/ })()
;