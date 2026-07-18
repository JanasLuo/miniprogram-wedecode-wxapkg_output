$gwx71_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_5 || [];
function gz$gwx71_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'templateId']]]],[[2,'!'],[[2,'!'],[[7],[3,'contextId']]]]])
Z([3,'moduleError'])
Z([3,'waimaiadwx'])
Z([[7],[3,'contextId']])
Z([[7],[3,'customEnvs']])
Z([[7],[3,'data']])
Z([[7],[3,'debug']])
Z([3,'wx_channel_platinum'])
Z([[7],[3,'templateId']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_5=true;
var x=['./waimai-mt-sub-6/packages/index/components/platinum-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_5_1()
var c1D=_v()
_(r,c1D)
if(_oz(z,0,e,s,gg)){c1D.wxVkey=1
var o2D=_mz(z,'common-container',['bind:moduleError',1,'biz',1,'contextId',2,'customEnvs',3,'data',4,'debug',5,'moduleId',6,'templateId',7],[],e,s,gg)
_(c1D,o2D)
}
c1D.wxXCkey=1
c1D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/packages/index/components/platinum-container/index.wxml'] = [$gwx71_XC_5, './waimai-mt-sub-6/packages/index/components/platinum-container/index.wxml'];else __wxAppCode__['waimai-mt-sub-6/packages/index/components/platinum-container/index.wxml'] = $gwx71_XC_5( './waimai-mt-sub-6/packages/index/components/platinum-container/index.wxml' );
	;__wxRoute = "waimai-mt-sub-6/packages/index/components/platinum-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-6/packages/index/components/platinum-container/index.js";define("waimai-mt-sub-6/packages/index/components/platinum-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../waimai-mt/mt-app-adaptor.js"),t=e.Component,i=e.wx,a=e.getApp,n=require("../../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/extends.js"));Object.defineProperty(exports,"__esModule",{value:!0});var r=require("../../../../../npm/qs/lib/index.js"),o=(require("../../../../../waimai-mt/npm/analytics/wechat-sdk3_10_0/lib/index.js"),require("../../../../../waimai-mt/npm/r2x/module-container1_5_2/lib/index.js")),d=require("../../../../../waimai-mt/constants.js").NAME,s=require("../../channel-page/mach-adChannel-template/index.js");t({behaviors:[],properties:{debug:Boolean,data:Object,templateId:String,cid:String,customLxExtra:Object},data:{contextId:null},lifetimes:{attached:function(){var e=this,t=o.default.createContext({onClick:function(e){if("string"==typeof e&&0===e.indexOf("https://wxapp")){var t=e.slice(13);i.navigateTo({url:t})}return!0},onLongpress:function(){return!0},machNativeEventHandler:function(){},onLxEvent:function(t,s,c){var u=c.uniqueID,l=s.bid,p=s.lab||{};if(!l)return null;var m=function(e,t,i){return e+"_"+t+"_"+i}(u,l,p.slide_num),f=p.extra||{},g=(global.mmb.getLoginInfoSync()||{}).userId;f.userId=g;var h=p.chargeInfo||p.charge_info||{};try{"string"==typeof h&&(h=r.parse(h||""))}catch(e){}var x=1===t,_={extra:f,adType:p.ad_type||p.adType,adChargeInfo:h},y=(0,n.default)({},p,e.properties.customLxExtra||{},{ad:JSON.stringify(_),index:1,adlog_identifier:m,ad_id:p.ad_id||p.adId,poi_id:p.poi_id||p.poiId,api_pos:"P0_1",mach_type:"R2XModule"});["chargeInfo","charge_info","adId","poiId"].forEach((function(e){delete y[e]}));var v={mach_type:"R2XModule",wm_ctype:d};try{v.wm_did=i.getStorageSync("UUID")}catch(e){e.message}try{v.lch=i.getStorageSync("wx_scene")}catch(e){e.message}return o.NativeModules.call("wmstatistics",x?"viewsh":"clicksh",JSON.stringify({eventid:l,chargeinfo:r.stringify(_.adChargeInfo),adtype:_.adType,ext:r.stringify(v)}),(function(e){})),x?(a().lx.lxMge.view("b_gu7hjsyw",(0,n.default)({},e.properties.customLxExtra)),a().lx.lxMge.view(l,y)):a().lx.lxMge.click(l,y),!1},onShEvent:function(){return!1},renderListener:function(){},templateMap:s});this.setData({contextId:t.id})}},methods:{moduleError:function(e){}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-6/packages/index/components/platinum-container/index.js'});require("waimai-mt-sub-6/packages/index/components/platinum-container/index.js");