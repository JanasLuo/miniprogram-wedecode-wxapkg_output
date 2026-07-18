$gwx34_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_36 || [];
function gz$gwx34_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'debug-panel'])
Z([[2,'==='],[[7],[3,'platform']],[1,'mt']])
Z([[2,'==='],[[7],[3,'selectedEnv']],[1,'prod']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_36=true;
var x=['./hotel-roomService/pages/simple-debug-panel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_36_1()
var t9N=_n('view')
_rz(z,t9N,'class',0,e,s,gg)
var e0N=_v()
_(t9N,e0N)
if(_oz(z,1,e,s,gg)){e0N.wxVkey=1
}
var bAO=_v()
_(t9N,bAO)
if(_oz(z,2,e,s,gg)){bAO.wxVkey=1
}
e0N.wxXCkey=1
bAO.wxXCkey=1
_(r,t9N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pages/simple-debug-panel/index.wxml'] = [$gwx34_XC_36, './hotel-roomService/pages/simple-debug-panel/index.wxml'];else __wxAppCode__['hotel-roomService/pages/simple-debug-panel/index.wxml'] = $gwx34_XC_36( './hotel-roomService/pages/simple-debug-panel/index.wxml' );
	;__wxRoute = "hotel-roomService/pages/simple-debug-panel/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pages/simple-debug-panel/index.js";define("hotel-roomService/pages/simple-debug-panel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js"),a=require("../../npm/@nibfe/hotel-mini-programs-shared/dist/shared.esm-bundler.js");function o(){return(o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e}).apply(this,arguments)}var i={id:8e3,name:"冥王星",lat:-78.44295,lng:47.60355},s={data:{currentEnv:"",selectedEnv:"",appMock:!1,platform:"mt",envList:[{name:"线上",value:"prod"},{name:"test/qa",value:"test"}]},onShow:function(){var t=(0,a.getDebugCache)();if(t&&t.able){this.debugCache=t;var n=t.config;n.appMock=(0,a.getMtAppMock)(),this.setData({currentEnv:n.currentEnv,selectedEnv:n.currentEnv,ptest:n.ptest,appMock:n.appMock})}else e.navigateBack()},changeEnv:function(e){var t=this,a=e.currentTarget.dataset.info.value,o=this.data.appMock;if(a!==this.data.selectedEnv){var i="test"===a;if(!i||o){var s=(0,n.getLoginSDK)(getApp);s.setEnv(a),s.ensureLoginPage().then((function(){t.debugCache.config.currentEnv=a,i&&(t.debugCache.config.ptest=!1),t.setData({selectedEnv:a},(function(){setTimeout((function(){t.home()}),1e3)}))}))}else this.showModal("提示","请切换AppMock域名，再切换环境，可参考文档")}},home:function(){e.reLaunch({url:"/hotel/pages/home/index"})},showModal:function(t,n,a){e.showModal({title:t,content:n,showCancel:!1,confirmText:"我知道了",confirmColor:"#3CC51F",success:function(){return a&&a()}})},changePtest:function(e){var t=e.detail.value;this.setData({ptest:t}),this.debugCache.config.ptest=t},selectPluto:function(){getApp().citySDK.setCityInfo(o({},i)),this.showToast("当前选择城市为 "+i.name)},showToast:function(t){e.showToast({title:t,icon:"none",duration:2e3})},changeAppMock:function(t){t.detail.value,e.navigateTo({url:"/debug-panel/pages/index/index"})}};(0,n.monitorPage)(s,t);
},{isPage:true,isComponent:true,currentFile:'hotel-roomService/pages/simple-debug-panel/index.js'});require("hotel-roomService/pages/simple-debug-panel/index.js");