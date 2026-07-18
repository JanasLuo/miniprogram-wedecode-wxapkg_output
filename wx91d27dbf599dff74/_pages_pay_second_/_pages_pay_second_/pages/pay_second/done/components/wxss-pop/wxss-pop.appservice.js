$gwx21_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_5 || [];
function gz$gwx21_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'wxssPop']],[3,'show']])
Z([[2,'&&'],[[6],[[7],[3,'wxssPop']],[3,'show']],[[2,'!'],[[6],[[7],[3,'wxssPop']],[3,'isAniCloseing']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_5=true;
var x=['./pages/pay_second/done/components/wxss-pop/wxss-pop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_5_1()
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(r,xWB)
if(_oz(z,1,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_second/done/components/wxss-pop/wxss-pop.wxml'] = [$gwx21_XC_5, './pages/pay_second/done/components/wxss-pop/wxss-pop.wxml'];else __wxAppCode__['pages/pay_second/done/components/wxss-pop/wxss-pop.wxml'] = $gwx21_XC_5( './pages/pay_second/done/components/wxss-pop/wxss-pop.wxml' );
	;__wxRoute = "pages/pay_second/done/components/wxss-pop/wxss-pop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_second/done/components/wxss-pop/wxss-pop.js";define("pages/pay_second/done/components/wxss-pop/wxss-pop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var s=require("../../../../../bases/component"),t=function(s){if(s&&s.__esModule)return s;var t={};if(null!=s)for(var n in s)Object.prototype.hasOwnProperty.call(s,n)&&(t[n]=s[n]);return t.default=s,t}(require("../../../common/report")),n=require("../../ptags"),e=require("../../../proxies/models/done");new s.JDComponent({properties:{},data:{wxsst:""},attached:function(){this.onWxssBannerPopTap=this.helper.throttle(this.onWxssBannerPopTap.bind(this),3e3)},methods:{load:function(s){var e=this,o=(s=s||{}).wxsst;if(o)return this.options=s,this.getWxssBanner().then(function(s){if(s.img||s.popImg){var a={wxsst:o||""};return s.img?(a.wxssBannerImg=e.helper.getImg(s.img,710,260),t.addPtagExposure(n.PtagConstants.WXSYS_DONE_BANNER_EXPOSURE)):a.wxssBannerImg="",s.popImg?(a.wxssPop={show:!0,isAniCloseing:!1,img:e.helper.getImg(s.popImg,400,478)},t.addPtagExposure(n.PtagConstants.WXSYS_DONE_POP_BANNER_EXPOSURE)):a.wxssPop={show:!1,isAniCloseing:!1,img:""},e.setData(a),a}})},onWxssBannerPopTap:function(s){t.addPtag(n.PtagConstants.WXSYS_DONE_POP_BANNER_CLICK),this.$goto("/pages/pay_second/payGift/index",{wxsst:this.options.wxsst,dealId:this.options.dealId},"redirectTo")},onWxssBannerPopCloseTap:function(s){var e=this;t.addPtag(n.PtagConstants.WXSYS_DONE_POP_CLOSE_CLICK),e.setData({"wxssPop.isAniCloseing":!0}),e.$setTimeout(function(){e.setData({"wxssPop.show":!1,"wxssPop.isAniCloseing":!1})},600)},getWxssBanner:function(){return(0,e.getWxssBanner)()}}});
},{isPage:false,isComponent:true,currentFile:'pages/pay_second/done/components/wxss-pop/wxss-pop.js'});require("pages/pay_second/done/components/wxss-pop/wxss-pop.js");