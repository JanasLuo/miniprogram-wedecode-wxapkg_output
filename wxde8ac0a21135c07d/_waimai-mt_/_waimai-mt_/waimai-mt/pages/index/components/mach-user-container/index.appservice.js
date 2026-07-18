$gwx65_XC_144=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_144 || [];
function gz$gwx65_XC_144_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_144_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_144_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_144_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'templateId']]]],[[2,'!'],[[7],[3,'hideTemplate']]]],[[2,'!'],[[2,'!'],[[7],[3,'contextId']]]]])
Z([3,'moduleError'])
Z([3,'waimai_home_index'])
Z([[7],[3,'contextId']])
Z([[7],[3,'customEnvs']])
Z([[7],[3,'data']])
Z([[7],[3,'debug']])
Z([3,'wx_wm_index'])
Z([[7],[3,'templateId']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_144_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_144_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_144=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_144=true;
var x=['./waimai-mt/pages/index/components/mach-user-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_144_1()
var oN7=_v()
_(r,oN7)
if(_oz(z,0,e,s,gg)){oN7.wxVkey=1
var fO7=_mz(z,'common-container',['bind:moduleError',1,'biz',1,'contextId',2,'customEnvs',3,'data',4,'debug',5,'moduleId',6,'templateId',7],[],e,s,gg)
_(oN7,fO7)
}
oN7.wxXCkey=1
oN7.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_144";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_144();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/mach-user-container/index.wxml'] = [$gwx65_XC_144, './waimai-mt/pages/index/components/mach-user-container/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/mach-user-container/index.wxml'] = $gwx65_XC_144( './waimai-mt/pages/index/components/mach-user-container/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/mach-user-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/mach-user-container/index.js";define("waimai-mt/pages/index/components/mach-user-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor.js"),t=e.Component,r=e.wx,n=e.getApp,a=e.getCurrentPages,i=require("../../../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../../npm/babel/runtime7_2_0/helpers/extends.js")),s=require("../../../../utils/warden.config.js"),u=require("../../utils.js"),l=require("../../../../utils/openWxChannel.js"),o=require("../../../../machInit.js"),c=require("../../../../constants.js"),m=require("../../../../npm/promise-polyfill6_0_2/promise.js");Object.defineProperty(exports,"__esModule",{value:!0});require("../../../../../npm/qs/lib/index.js"),require("../../../../npm/analytics/wechat-sdk3_10_0/lib/index.js");var p=require("../../../../npm/r2x/module-container1_5_2/lib/index.js"),d=require("../../../../utils/throttle.js"),f=[function(){return require.async("../../../../../waimai-mt-sub-1/packages/mach-common-template/index.js")},function(){return require.async("../../../../../waimai-mt-sub-5/packages/mach-user-template/index.js")},function(){return require.async("../../../../../waimai-mt-sub-2/packages/mach-mactivity-template/index.js")}],h={},v=new Map,g=function(e,t,r){var n=m.resolve(e());return t.set(r,(function(){return n})),n.then((function(e){return t.set(r,(function(){return e})),{status:"ful",value:e}})).catch((function(e){return t.delete(r),{status:"rej",reason:e}}))},_=function(e,t){return m.all(e.map((function(e,t){return v.has(t)?m.resolve(v.get(t)()).then((function(e){return{status:"ful",value:e}})).catch((function(r){return v.delete(t),g(e,v,t)})):g(e,v,t)}))).then((function(e){try{h[t]||(h[t]=!0,o.owlInstance.setMetric(t,1,{status:(e||[]).map((function(e){return e&&e.status||"fulrej"})).join(","),version:c.VERSION,keys:(e||[]).map((function(e){return e&&e.value?Object.keys((0,o.isObj)(e.value)?e.value:{}).length:"-1"})).join(",")}))}catch(e){}return e.reduce((function(e,t){return"ful"===t.status?Object.assign({},e,t.value):e}),{})}))};t({behaviors:[],properties:{debug:Boolean,data:Object,templateId:String,cid:String,customLxExtra:Object,customEnvs:Object},data:{contextId:null,hideTemplate:!1},observers:{data:function(){this.data.hideTemplate&&this.setData({hideTemplate:!1})}},lifetimes:{attached:function(){var e=this,t=d((function(t){if((0,l.isWxChannel)(t))(0,l.openWxChannel)(t);else try{e.preloadNavigateTo({url:t})}catch(e){r.navigateTo({url:t,fail:function(e){var t=(e||{}).errMsg;(0,s.customError)({level:"info",error_level_sub:"新首页跳转到二级页面失败",content:t||""})}})}}),500);try{var m=p.default.createContext({onClick:function(e){return t(e),!0},onLongpress:function(){return!0},machNativeEventHandler:function(t,i){if("openDynamicDialog"===t){var s=JSON.parse(i).alert_module_list[0].template_id,u=JSON.parse(i).alert_module_list[0].json_data;a()[a().length-1].setData({templateId:s,templateData:u})}else if("jumpToPoiList"==t)r.pageScrollTo({selector:"#poi-list-achor"});else if("close"==t)a()[a().length-1].setData({templateId:""});else if("parentClose"===t)e.triggerEvent("close");else if("jumpUrl"===t)e.triggerEvent("jumpUrl",i);else if("clickCardCouponFilter"===t&&i){var l=n().eventBus,o=("string"==typeof i?JSON.parse(i):i).string_data;l.fire("couponfilter:show",o)}},onLxEvent:function(e,t,r){r.uniqueID;var a=1===e?"view":"click",s=n().globalData.machCardCacheRender,l=t.bid,o=t.lab,c=void 0===o?{}:o;if(!s||"view"!==a){var m={};s&&(m.is_cache=1);var p=(0,u.getCommonBurryParams)(),d=p.current_screen,f=p.filter,h=p.load_type,v=p.seqNumber,g=p.rank_list_id,_=Object.assign({},(0,i.default)({},c),(0,i.default)({},m),{intent_type:0,cid:"c_m84bv26",load_type:h,request_type:2,filter:f,current_screen:d,seqNumber:v,rank_list_id:g});global.mmb.lx[a](l,_)}},onShEvent:function(){return!1},templateMap:_(f,"requireUserTem")});this.setData({contextId:m.id})}catch(e){o.owlInstance.setMetric("getMachTem",1,{templateId:this.properties.templateId,errorMessage:e,version:c.VERSION})}}},methods:{moduleError:function(e){(0,s.customError)({level:"info",error_level_sub:"马赫模版内部报错",content:e||""}),this.setData({hideTemplate:!0}),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/mach-user-container/index.js'});require("waimai-mt/pages/index/components/mach-user-container/index.js");