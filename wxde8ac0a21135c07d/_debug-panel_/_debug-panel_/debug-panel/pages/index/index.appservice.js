$gwx3_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_2 || [];
function gz$gwx3_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[12],[[6],[[6],[[6],[[7],[3,'modules']],[3,'apiTest']],[3,'permission']],[3,'indexOf']],[[5],[[7],[3,'$appName']]]],[[2,'-'],[1,1]]])
Z([[6],[[7],[3,'toggleType']],[3,'clear']])
Z([[7],[3,'validateVal']])
Z([3,'home-icon'])
Z([3,'https://p0.meituan.net/travelcube/cc84d50813a1cb7269eda43add1c72541182.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_2=true;
var x=['./debug-panel/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_2_1()
var oR=_n('toolkit')
_(r,oR)
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(r,oP)
if(_oz(z,1,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(r,xQ)
if(_oz(z,2,e,s,gg)){xQ.wxVkey=1
}
var fS=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(r,fS)
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['debug-panel/pages/index/index.wxml'] = [$gwx3_XC_2, './debug-panel/pages/index/index.wxml'];else __wxAppCode__['debug-panel/pages/index/index.wxml'] = $gwx3_XC_2( './debug-panel/pages/index/index.wxml' );
	;__wxRoute = "debug-panel/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="debug-panel/pages/index/index.js";define("debug-panel/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),o=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),n=require("./config.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),s=require("../../../utils/horn-env.js"),r=s.getHornEnv,u=s.setHornEnv,g=s.hornEnvType,p=require("../../utils/mockutils-appmock-api/index.js"),l=p.startAppMock,f=p.stopAppMock,d=require("../../utils/mockutils-papi-api/index.js"),h=d.startPapiMock,m=d.stopPapiMock,v=require("../../utils/common-util.js"),S=v.proxyInfoKey,b=v.setMockMode,k=v.getMockMode,D=getApp(),y=D.accountSDK,T=D.lx,w="papi",M="appmock",x="fail",E="close";n.resources.group.appJsonApi="https://portal-portm.meituan.com/weapp/hotfix/v3/pro/appjson/mtweapp/".concat(D.version||"default");D.globalData=D.globalData||{},D.globalData.$appName="group",D.globalData.$fromResource=n.resources.group,i({data:{toggleType:{token:!1,clear:!1},userInfo:{isTest:!1},apiInfo:{env:c.config.env,envType:c.config.envType},mockState:{mode:k()},hornEnv:r()},onLoad:function(){var e="test"!==y.getEnv();this.setData({modules:n.modules,"userInfo.isTest":!e,hornEnv:r()}),this.switchRequestLogInit(),this.lxSet(),this.setData({apiInfo:{env:c.config.env,envType:c.config.envType},mockState:{mode:k()}})},toggle:function(e){var o=e.currentTarget.dataset.type,n=t({},this.data.toggleType);n[o]=!n[o],this.setData({toggleType:n})},openWxDebug:function(){a.setStorageSync("debug","enable"),a.setEnableDebug&&a.setEnableDebug({enableDebug:!0})},closeWxDebug:function(){a.setStorageSync("debug",""),a.setEnableDebug&&a.setEnableDebug({enableDebug:!1})},loginEnvChange:function(e){var t=this,n=e.detail.value;n?(a.setStorageSync("loginEnv","test"),c.config.env="test",y.setEnv("test"),o.default.emit("apiEnvChanged","test"),c.config.setStorage&&c.config.setStorage()):(c.config.env="production",y.setEnv("prod"),o.default.emit("apiEnvChanged","production"),a.setStorageSync("loginEnv","production"),b(E),f(),c.config.setStorage&&c.config.setStorage()),this.setData({"userInfo.isTest":n}),y.login({forceLogin:!0}).then((function(e){D.saveLoginData&&D.saveLoginData(e),t.goHome()}))},hornEnvChange:function(e){var t=(e&&e.detail).value,o=g.production;t&&(o=g.test),u(o),this.setData({hornEnv:o}),a.showModal({title:"切换horn配置".concat(o,"环境成功"),content:"请点击右上角刷新小程序以访问".concat(o,"环境horn配置"),showCancel:!1,confirmText:"我知道了"})},goHome:function(){a.reLaunch({url:"/index/pages/mt/mt"})},switchRequestLogInit:function(){this.setData({openRequestLog:c.config.openRequestLog})},handleClearInfo:function(){a.showModal({title:"提示",content:"确定要否全部清理？",success:function(e){e.confirm&&a.clearStorage({success:function(){a.showToast({title:"数据清理成功",icon:"success"})},fail:function(){a.showToast({title:"数据清理失败",icon:"success"})}})}})},lxSet:function(){try{var e=a.getStorageSync("lxDebugCode");e||(e=Math.random().toString().slice(2,8),a.setStorage({key:"lxDebugCode",data:e})),T.debug(!0,{code:e}),this.setData({validateVal:e})}catch(e){}},copyInfo:function(e){var t=e.currentTarget.dataset.val;a.setClipboardData({data:t})},handleMockFn:function(e,t){var o=this,n=this;return function(i){return i.detail.value?new Promise((function(e){switch(t){case M:e(f());break;case w:e(m())}})).then((function(){var t;switch(e){case M:t=l();break;case w:t=h()}return t})).then((function(t){c.config.portmToken=t;var o=a.getStorageSync(S)||{};o.portmToken=t,a.setStorageSync(S,o),b(e),n.setData({mockState:{mode:e}}),c.config.env&&0!==c.config.env.indexOf("prod")||(c.config.env="gray-prod",setTimeout((function(){c.config.setStorage&&c.config.setStorage()}),500)),a.showToast({icon:"none",title:"成功启用MOCK, 类型:".concat(e)})})).catch((function(t){a.showToast({icon:"none",title:"启用MOCK失败, 类型:".concat(e)}),console.error(t),o.closeMock(x,n)})):new Promise((function(t){var o;switch(e){case M:o=f();break;case w:o=m()}t(o)})).then((function(){o.closeMock(E,n)}))}},handlePapiMockSwitch:function(e){return this.handleMockFn("papi","appmock")(e)},handleAppMockSwitch:function(e){return this.handleMockFn("appmock","papi")(e)},closeMock:function(e,t){c.config.portmToken="",c.config.env="production",D.globalData.envInfo={};var o=a.getStorageSync(S)||{};o.portmToken=null,a.setStorageSync(S,o),b(e),t.setData({mockState:{mode:e}},(function(){c.config.setStorage&&c.config.setStorage()}))}});
},{isPage:true,isComponent:true,currentFile:'debug-panel/pages/index/index.js'});require("debug-panel/pages/index/index.js");