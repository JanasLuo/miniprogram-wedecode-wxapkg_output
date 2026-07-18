$gwx48_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_0 || [];
function gz$gwx48_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shareposter']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_0=true;
var x=['./pages/h5share/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5share/index/index.wxml'] = [$gwx48_XC_0, './pages/h5share/index/index.wxml'];else __wxAppCode__['pages/h5share/index/index.wxml'] = $gwx48_XC_0( './pages/h5share/index/index.wxml' );
	;__wxRoute = "pages/h5share/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5share/index/index.js";define("pages/h5share/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../bases/page.js"),a=require("../../../api/Ptag/Ptag_utils.js"),e=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}(require("../../../common/fe_report/usability.js")),s=require("../common/utils"),r=require("../../../common/url_utils");new t.JDPage({data:{atmosimgurl:"",bgimg:"",shareposter:0,postertitle:"",posterdesc:"",posterimgurl:"",sharebtnptag:"",posterbtnptag:"",saveposterptag:"",pvptag:"",sharetitle:"",shareurl:"pages/index/index",shareimgurl:"",sharebtnbg:"linear-gradient(-135deg, #F2140C 0%, #F2270C 70%, #F24D0C 100%)",noneBtnBg:1,isautoback:0,isGetUserAuth:0,isFromShare:!1},onShow:function(){this.data.isautoback&&this.data.isFromShare&&wx.navigateBack()},onLoad:function(t){(0,s.setNavBarTitle)();var r={};r.atmosimgurl=t.atmosimgurl&&decodeURIComponent(t.atmosimgurl)||this.data.atmosimgurl,r.bgimg=t.bgimg&&decodeURIComponent(t.bgimg)||this.data.bgimg,r.shareposter=parseInt(t.shareposter||this.data.shareposter),r.noneBtnBg=parseInt(t.noneBtnBg||this.data.noneBtnBg),this.data.postertitle=t.postertitle||this.data.postertitle,this.data.postertitle||(this.data.postertitle=t.sharetitle),this.data.posterdesc=t.posterdesc||this.data.posterdesc,this.data.posterimgurl=t.posterimgurl||this.data.posterimgurl,this.data.isautoback=parseInt(t.isautoback||this.data.isautoback),this.data.sharebtnptag=t.sharebtnptag,this.data.posterbtnptag=t.posterbtnptag,this.data.pvptag=t.pvptag,this.data.saveposterptag=t.saveposterptag,this.data.sharetitle=t.sharetitle&&decodeURIComponent(t.sharetitle)||this.data.sharetitle,this.data.shareurl=t.shareurl&&decodeURIComponent(t.shareurl)||this.data.shareurl,this.data.shareurl=this.removeUnnecessaryParams(this.data.shareurl),this.data.shareurlbak=this.data.shareurl,this.data.shareimgurl=t.shareimgurl&&decodeURIComponent(t.shareimgurl),this.data.isGetUserAuth=parseInt(t.isGetUserAuth||this.data.isGetUserAuth),this.data.shareurl=/^pages\//.test(this.data.shareurl)?this.data.shareurl:(0,s.getIndexUrl)()+"?open_url="+encodeURIComponent(this.data.shareurl),this.data.postertitle&&this.data.posterdesc&&this.data.posterimgurl||(r.shareposter=0),0!==r.shareposter?r.noneBtnBg=0:r.sharebtnbg=t.sharebtnbg&&decodeURIComponent(t.sharebtnbg)||this.data.sharebtnbg,this.setData(r),this.data.pvptag&&a.PtagUtils.addPtag(this.data.pvptag),t.atmosimgurl||e.umpBiz({bizid:"1222",operation:1,result:"1",message:"atmosimgurl不能为空"}),t.sharetitle||e.umpBiz({bizid:"1222",operation:1,result:"1",message:"sharetitle不能为空"}),t.shareurl||e.umpBiz({bizid:"1222",operation:1,result:"1",message:"shareurl不能为空"}),t.shareimgurl||e.umpBiz({bizid:"1222",operation:1,result:"1",message:"shareimgurl不能为空"}),t.shareposter&&(t.postertitle||e.umpBiz({bizid:"1222",operation:1,result:"1",message:"postertitle不能为空"}),t.posterdesc||e.umpBiz({bizid:"1222",operation:1,result:"1",message:"posterdesc不能为空"}),t.posterimgurl||e.umpBiz({bizid:"1222",operation:1,result:"1",message:"posterimgurl不能为空"}))},removeUnnecessaryParams:function(t){return t?(t=(0,r.removeUrlParam)(t,"cookie"),t=(0,r.removeUrlParam)(t,"sens"),t=(0,r.removeUrlParam)(t,"wxappSeries")):""},onShareAppMessage:function(t){return this.data.isFromShare=!0,this.data.sharebtnptag&&a.PtagUtils.addPtag(this.data.sharebtnptag),{title:this.data.sharetitle||(0,s.getDefaultShareTitle)(),path:this.data.shareurl,imageUrl:this.data.shareimgurl}},handlePoster:function(){this.data.posterbtnptag&&a.PtagUtils.addPtag(this.data.posterbtnptag),this.$goto("/pages/h5share/poster/index",{bgimg:this.data.bgimg,saveposterptag:this.data.saveposterptag,postertitle:this.data.postertitle,posterdesc:this.data.posterdesc,posterimgurl:this.data.posterimgurl,sharebtnptag:this.data.sharebtnptag,sharetitle:this.data.sharetitle,shareurl:this.data.shareurl,shareurlbak:this.data.shareurlbak,shareimgurl:this.data.shareimgurl,isGetUserAuth:this.data.isGetUserAuth})}});
},{isPage:true,isComponent:true,currentFile:'pages/h5share/index/index.js'});require("pages/h5share/index/index.js");