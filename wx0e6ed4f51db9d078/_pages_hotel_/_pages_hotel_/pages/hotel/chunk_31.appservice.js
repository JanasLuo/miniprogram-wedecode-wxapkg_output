$gwx20_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_25 || [];
function gz$gwx20_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_25=true;
var x=['./pages/hotel/view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotel/view/index.wxml'] = [$gwx20_XC_25, './pages/hotel/view/index.wxml'];else __wxAppCode__['pages/hotel/view/index.wxml'] = $gwx20_XC_25( './pages/hotel/view/index.wxml' );
	;__wxRoute = "pages/hotel/view/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotel/view/index.js";define("pages/hotel/view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../cwx/cwx.js"),a=e(require("../common/utils/url.js")),i=e(require("../common/hpage/huser"));(0,t.CPage)({pageId:"10320674802",data:{url:"",image:"",auth:"",mine:0},model:{needAuth:!1},onLoad:function(e){this.options=e;var a=t.cwx.cwx_mkt.openid;if(e.mktshare){var i=JSON.parse(t.cwx.util.mktBase64Decode(e.mktshare.replace(/\(\)/g,"="))).fromopenid,o=this.data;o.mine=a===i?1:0,this.setData(o)}this.login();try{this.ubtDevTrace&&this.ubtDevTrace("d_HTL_WX_view_source",e)}catch(e){}},login:function(){wx.j("Gbn");var e=this;if(this.needAuth(),t.cwx.user.isLogin()||!this.model.needAuth)return this.load();i.default.login({callback:function(){wx.j("tX3"),t.cwx.user.auth?e.load():t.cwx.showModal({title:"提示",content:"请登录后继续访问页面",success:function(a){wx.j("T5o"),a.confirm?e.login():t.cwx.navigateBack()}})}})},needAuth:function(){wx.j("NlY");var e=decodeURIComponent(this.options.url);return this.model.needAuth=!!a.default.getUrlParam(e,"needauth"),this.model.needAuth},load:function(){wx.j("0Ks");var e=this.options,i=t.cwx.user.auth,o=decodeURIComponent(e.image),n=decodeURIComponent(e.url);n&&(n=a.default.setParams(n,{wemp:1,mine:this.data.mine})),i&&this.model.needAuth&&(n="https://m.ctrip.com/webapp/hotel/wechatlab/jump?auth=".concat(i,"&url=").concat(encodeURIComponent(n))),this.setData({url:n,image:o,auth:t.cwx.user.auth})},onShareAppMessage:function(e){var t="".concat(this.getPageStack().pop(),"?url=").concat(encodeURIComponent(e.webViewUrl));return this.data.image&&(t+="&image=".concat(encodeURIComponent(this.data.image))),{path:t,imageUrl:this.data.image||"https://pages.ctrip.com/hotel_h5/res/img/weichat-sharehb.jpg"}}});
},{isPage:true,isComponent:true,currentFile:'pages/hotel/view/index.js'});require("pages/hotel/view/index.js");