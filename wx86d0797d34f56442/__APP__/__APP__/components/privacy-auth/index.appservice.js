$gwx_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
function gz$gwx_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_4=true;
var x=['./components/privacy-auth/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_4_1()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/privacy-auth/index.wxml'] = [$gwx_XC_4, './components/privacy-auth/index.wxml'];else __wxAppCode__['components/privacy-auth/index.wxml'] = $gwx_XC_4( './components/privacy-auth/index.wxml' );
	;__wxRoute = "components/privacy-auth/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/privacy-auth/index.js";define("components/privacy-auth/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(0,require("../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../pages/login/util.js")),i=new Set,n=t.default.getLoginConfig(),o=new Set;wx.onNeedPrivacyAuthorization&&wx.onNeedPrivacyAuthorization((function(t){"function"==typeof e&&e(t)}));Component({data:{visible:!1,logo:n.appIcon,appName:n.appName,desc1:"用户隐私保护指引提示",urlTitle:"用户隐私保护指引",title:"".concat(n.appName," 申请"),desc2:"点击“同意”按钮代表你已阅读并同意前述协议"},lifetimes:{attached:function(){var t=this,n=function(){return t.disPopUp()};e=function(e){i.add(e),t.popUp(),function(e){o.forEach((function(t){e!==t&&t()}))}(n)},o.add(n),this.closePopUp=n},detached:function(){o.delete(this.closePopUp)}},methods:{handleAgree:function(e){this.disPopUp(),i.forEach((function(e){return e({event:"agree",buttonId:"agree-btn"})})),i.clear()},handleDisagree:function(e){this.disPopUp(),i.forEach((function(e){return e({event:"disagree"})})),i.clear()},popUp:function(){!this.data.visible&&this.setData({visible:!0})},disPopUp:function(){this.data.visible&&this.setData({visible:!1})},openPrivacyContract:function(){wx.openPrivacyContract({fail:console.warn})}}});
},{isPage:false,isComponent:true,currentFile:'components/privacy-auth/index.js'});require("components/privacy-auth/index.js");