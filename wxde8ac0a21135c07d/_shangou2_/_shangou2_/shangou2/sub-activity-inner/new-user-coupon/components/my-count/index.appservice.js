$gwx58_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_67 || [];
function gz$gwx58_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'my-count-wrap'])
Z([3,'closeRuleDialog'])
Z([[7],[3,'ruleShow']])
Z([3,'closeCashOnWay'])
Z([[7],[3,'showCashOnWay']])
Z([1,false])
Z([3,'closeShowMsgDialog'])
Z([[7],[3,'showMsgDialog']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_67=true;
var x=['./shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_67_1()
var tQJB=_n('view')
_rz(z,tQJB,'class',0,e,s,gg)
var eRJB=_mz(z,'common-dialog',['bind:closeDialog',1,'show',1],[],e,s,gg)
_(tQJB,eRJB)
var bSJB=_mz(z,'common-dialog',['bind:closeDialog',3,'show',1,'showClose',2],[],e,s,gg)
_(tQJB,bSJB)
var oTJB=_mz(z,'common-dialog',['bind:closeDialog',6,'show',1,'showClose',2],[],e,s,gg)
_(tQJB,oTJB)
_(r,tQJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_67";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.wxml'] = [$gwx58_XC_67, './shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.wxml'];else __wxAppCode__['shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.wxml'] = $gwx58_XC_67( './shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.wxml' );
	;__wxRoute = "shangou2/sub-activity-inner/new-user-coupon/components/my-count/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.js";define("shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../shangou/adapter/index.js"),n=e(require("../../view_click.js")),s=e(require("../../../../../shangou/utils/mix.js")),r=e(require("../../../../../shangou/utils/business/errorInfoReport.js")),o=e(require("../../../../../shangou/utils/throttle.js")),c=require("../../../../../shangou/api/index.js").inviteMsgRemind,u=i.wxAPI.navigateTo,l={properties:{showMsgDialog:{type:Boolean,value:!1},showOpenDialog:{type:Boolean,value:!1,observer:function(e){e?this.setData({showMsgDialog:!0,openDialog:!0}):this.setData({openDialog:!1})}},myWallet:{type:Object,value:{}},explain:{type:Object,value:{}},msgSwitch:{type:Boolean,value:!1,observer:function(e){this.setData({tipSwitch:e})}},Lxparams:{type:Object,value:{}},activityUuid:{type:String,value:""},inviteShareInfo:{type:Object,value:{}}},data:{showCashOnWay:!1},methods:{onRemindChange:function(e){var i=this;return a(t().mark((function a(){var n,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.currentTarget.dataset.ischange,s=e.currentTarget.dataset.setvaule,!n){t.next=11;break}return t.prev=3,t.next=6,c({permission:s});case 6:t.next=11;break;case 8:t.prev=8,t.t0=t.catch(3),n=!1;case 11:i.setData({showMsgDialog:!1,tipSwitch:s,openDialog:!s}),i._lxViewClick("click","b_waimai_u6du2pdx_mc",{distribution_style:i.data.tipSwitch?6:7});case 13:case"end":return t.stop()}}),a,null,[[3,8]])})))()},goCashOut:(0,o.default)((function(){var e=this.data.Lxparams,t=e.abtest,a=e.activity_user_type,i=e.cancel_from,n=e.channel_id,s=e.rule_id,o=e.teamId;this._lxViewClick("click","b_waimai_2cpg93wg_mc"),r.default.raptorSetMetric("SGClickGoCashOutBtn",1,{activityUuid:this.properties.activityUuid}),u({url:"/sub-activity-inner/new-user-coupon/collection_award/index?activityUuid=".concat(this.data.activityUuid,"&inviteShareInfo=").concat(JSON.stringify(this.data.inviteShareInfo||""),"&channel_id=").concat(n,"&rule_id=").concat(s,"&abtest=").concat(t,"&activity_user_type=").concat(a,"&cancel_from=").concat(i,"&teamId=").concat(o)}),r.default.raptorSetMetric("SGNavigateToExchangePageSuccess",1,{activityUuid:this.properties.activityUuid})}),500),switchChange:function(e){var t=e.detail.value;this.triggerEvent("showMsgRemindDialog",{value:t}),this.setData({tipSwitch:t,openDialog:t,showMsgDialog:!0})},goMpUrl:function(){var e=this.data.myWallet.msgRemind.url;u({url:"/pages/web-view/web-view?type=DIRECT&webviewUrl=".concat(encodeURIComponent(e)),notNeedAdapter:!1})},showCashOnWay:function(){this._lxViewClick("click","b_waimai_73gpf43s_mc"),this.setData({showCashOnWay:!0})},closeCashOnWay:function(){this.setData({showCashOnWay:!1})},closeShowMsgDialog:function(){this.setData({showMsgDialog:!1})}}};Component((0,s.default)(l,n.default));
},{isPage:false,isComponent:true,currentFile:'shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.js'});require("shangou2/sub-activity-inner/new-user-coupon/components/my-count/index.js");