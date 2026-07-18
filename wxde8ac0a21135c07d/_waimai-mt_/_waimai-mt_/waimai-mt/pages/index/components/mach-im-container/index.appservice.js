$gwx65_XC_142=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_142 || [];
function gz$gwx65_XC_142_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_142_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_142_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_142_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'templateId']]]],[[2,'!'],[[7],[3,'hideTemplate']]]],[[2,'!'],[[2,'!'],[[7],[3,'contextId']]]]])
Z([3,'moduleError'])
Z([3,'waimai_im'])
Z([[7],[3,'contextId']])
Z([[7],[3,'customEnvs']])
Z([[7],[3,'data']])
Z([[7],[3,'debug']])
Z([3,'wx_wm_im'])
Z([[7],[3,'templateId']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_142_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_142_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_142=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_142=true;
var x=['./waimai-mt/pages/index/components/mach-im-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_142_1()
var aH7=_v()
_(r,aH7)
if(_oz(z,0,e,s,gg)){aH7.wxVkey=1
var tI7=_mz(z,'common-container',['bind:moduleError',1,'biz',1,'contextId',2,'customEnvs',3,'data',4,'debug',5,'moduleId',6,'templateId',7],[],e,s,gg)
_(aH7,tI7)
}
aH7.wxXCkey=1
aH7.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_142";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_142();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/mach-im-container/index.wxml'] = [$gwx65_XC_142, './waimai-mt/pages/index/components/mach-im-container/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/mach-im-container/index.wxml'] = $gwx65_XC_142( './waimai-mt/pages/index/components/mach-im-container/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/mach-im-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/mach-im-container/index.js";define("waimai-mt/pages/index/components/mach-im-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor.js").Component,t=require("../../../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../../npm/babel/runtime7_2_0/helpers/extends.js")),a=require("../../../../utils/warden.config.js"),i=require("../../../../npm/promise-polyfill6_0_2/promise.js");Object.defineProperty(exports,"__esModule",{value:!0});var r=require("../../../../npm/r2x/module-container1_5_2/lib/index.js");require("../../../../api/index.js"),require("../../../../utils/subscribe-message.js"),require("../../../../utils/mtpayNew.js"),require("../../../../utils/mtpay.js"),require("../../../../api/wx.js");e({behaviors:[],properties:{debug:Boolean,data:Object,templateId:String,cid:String,customLxExtra:Object,customEnvs:Object},data:{contextId:null,hideTemplate:!1},observers:{data:function(){this.data.hideTemplate&&this.setData({hideTemplate:!1})}},lifetimes:{attached:function(){var e=this;r.default.registerNativeModule("wmimmach",{cache:function(e){return global.imMachCache?global.imMachCache(e):{}}});var a=r.default.createContext({onClick:function(t){if(global.imDetailMachClickHandler)return global.imDetailMachClickHandler(e.data.templateId,t)},onLongpress:function(){return!0},machNativeEventHandler:function(t,a){global.imMachNativeEventHandler&&global.imMachNativeEventHandler(e.data.templateId,t,a)},onLxEvent:function(e,a,i){i.uniqueID;var r=1===e?"view":"click",n=a.cid,l=void 0===n?"":n,s=a.bid,o=a.lab,u=void 0===o?{}:o,c="c_hgowsqb";l&&l.length>0&&(c=l),u.unified=1;var d=Object.assign({},(0,t.default)({},u),{cid:c});global.mmb.lx[r](s,d)},onShEvent:function(){return!1},templateMap:i.all([require.async("../../../../../waimai-mt-sub-4/packages/mach-im-template/index.js")]).then((function(e){return e.reduce((function(e,t){return Object.assign({},e,t)}),{})}))});this.setData({contextId:a.id})}},methods:{moduleError:function(e){(0,a.customError)({level:"info",error_level_sub:"马赫模版内部报错",content:e||""}),this.setData({hideTemplate:!0})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/mach-im-container/index.js'});require("waimai-mt/pages/index/components/mach-im-container/index.js");