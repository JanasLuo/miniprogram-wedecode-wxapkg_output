$gwx14_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_2 || [];
function gz$gwx14_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'food-add-wechat-con'])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/c7f42f3f02ae3737148524d58cf67c32313496.png@750w_80q'])
Z([3,'width: 100%;height: auto'])
Z([3,'food-add-wechat-img'])
Z([3,'aspectFit'])
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_2=true;
var x=['./lancer-async/components/add-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_2_1()
var xQ=_n('view')
_rz(z,xQ,'class',0,e,s,gg)
var oR=_mz(z,'image',['mode',1,'src',1,'style',2],[],e,s,gg)
_(xQ,oR)
var fS=_mz(z,'image',['showMenuByLongpress',-1,'class',4,'mode',1,'src',2],[],e,s,gg)
_(xQ,fS)
_(r,xQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/add-wechat/index.wxml'] = [$gwx14_XC_2, './lancer-async/components/add-wechat/index.wxml'];else __wxAppCode__['lancer-async/components/add-wechat/index.wxml'] = $gwx14_XC_2( './lancer-async/components/add-wechat/index.wxml' );
	;__wxRoute = "lancer-async/components/add-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/add-wechat/index.js";define("lancer-async/components/add-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/utils.js"),o=getApp();Component({data:{url:"",poiName:""},attached:function(){this.getWorkWxinInfo()},methods:{getPoiId:function(){var e=getCurrentPages(),t=e[e.length-1]||{};return t&&t.options&&t.options.poiId||""},msgReport:function(e){var t=e.content,r=e.sec_category,n=e.level,a=void 0===n?"info":n;o.owl&&o.owl.error&&o.owl.error.pushError({sec_category:r,content:t,category:"jsError",level:a},!0)},getWorkWxinInfo:function(){var o=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=o.getPoiId()){e.next=4;break}return o.msgReport({content:"",sec_category:"当前页面未获取到poiid",level:"warn"}),e.abrupt("return");case 4:r.wx.request({url:"".concat("https://apimeishi.meituan.com","/user/acquisition/workweixin/qrcode/query"),data:{poiId:n},success:function(e){e&&e.data&&0==e.data.code?o.setData({poiName:e.data.poiName,url:e.data.url}):o.msgReport({content:JSON.stringify(e),sec_category:"到餐获取企业微信二维码出错"})},fail:function(e){o.msgReport({content:JSON.stringify(e),sec_category:"到餐获取企业微信二维码接口出错",level:"warn"})}});case 5:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/add-wechat/index.js'});require("lancer-async/components/add-wechat/index.js");