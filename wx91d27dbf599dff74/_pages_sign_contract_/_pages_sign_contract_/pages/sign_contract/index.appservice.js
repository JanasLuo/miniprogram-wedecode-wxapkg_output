$gwx53_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_0 || [];
function gz$gwx53_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[7],[3,'init']],[[2,'!'],[[7],[3,'isReturn']]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'ppmsData']],[3,'contentArr']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_0=true;
var x=['./pages/sign_contract/index.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_0_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var fE=_v()
_(r,fE)
var cF=_oz(z,1,e,s,gg)
var hG=_gd(x[0],cF,e_,d_)
if(hG){
var oH=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[0],2,14)
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var cI=_v()
_(oD,cI)
if(_oz(z,4,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sign_contract/index.wxml'] = [$gwx53_XC_0, './pages/sign_contract/index.wxml'];else __wxAppCode__['pages/sign_contract/index.wxml'] = $gwx53_XC_0( './pages/sign_contract/index.wxml' );
	;__wxRoute = "pages/sign_contract/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/sign_contract/index.js";define("pages/sign_contract/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}function e(t,e){if(!(t=t||""))return[];for(var i=[],r="",a=-1,n=t.length,s=0;s<n;s++)t[s]==e?(++a%2==0?r&&i.push({text:r}):r&&i.push({text:r,inner:!0}),r=""):r+=t[s],s==n-1&&r&&i.push({text:r});return i}var i=t(require("../../models/pay/wechat_pay.js")),r=require("../../bases/page.js"),a=t(require("../../common/url_utils.js"));new r.JDPage({data:{init:!1,isLoading:!0,ppmsData:{}},g:{},onShow:function(){this.data.isReturn&&this.returnToLastPage("ok")},onLoad:function(t){var i=this,r=t.contractBizType,a=t.redirectUrl,n=t.redirectParams;this.g.contractBizType=r,this.g.redirectUrl=decodeURIComponent(a),this.g.redirectParams=n||{},this.biz.getPPMS(37622).then(function(t){var a={};if(t&&t.length>0)for(var n=0;n<t.length;n++)if(r==t[n].contractBizType){a=t[n];break}a.contentArr=e(a.content,"#"),i.setData({init:!0,isLoading:!1,ppmsData:a}),a.pageTitle&&wx.setNavigationBarTitle({title:a.pageTitle})}).catch(function(t){i.setData({init:!0,isLoading:!1})})},onContractBtnTap:function(){var t=this;this.setData({isLoading:!0}),i.contractPay({type:1,contractBizType:this.g.contractBizType},function(e){t.setData({isLoading:!1}),e?t.toast.show({icon:t.toast.ICON.NONE,content:e.msg||"开通失败，请稍后再试",duration:2e3,page:t}):t.setData({isReturn:!0})})},jumpToContractCancel:function(){this.returnToLastPage("cancel")},returnToLastPage:function(t){var e=this.g.redirectParams;e._sign_contract_status=t||"",this.g.redirectUrl.indexOf("https://")>-1?this.$goto("/pages/h5/index",{url:a.addUrlParam(this.g.redirectUrl,e)},"redirectTo"):0==this.g.redirectUrl.indexOf("/pages/")?this.$goto(this.g.redirectUrl,e,"redirectTo"):wx.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'pages/sign_contract/index.js'});require("pages/sign_contract/index.js");