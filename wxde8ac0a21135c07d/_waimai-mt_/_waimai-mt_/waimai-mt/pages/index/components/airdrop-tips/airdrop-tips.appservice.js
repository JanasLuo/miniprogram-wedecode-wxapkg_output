$gwx65_XC_137=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_137 || [];
function gz$gwx65_XC_137_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_137_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_137_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_137_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'show'])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([a,[3,'drop-tips-container '],[[2,'?:'],[[7],[3,'active']],[1,'active'],[1,'']]])
Z([3,'bannerlinkimg'])
Z([3,'https://p0.meituan.net/scarlett/56cfff3ed5cef99a7cc0683479615954250.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_137_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_137_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_137=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_137=true;
var x=['./waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_137_1()
var oH5=_v()
_(r,oH5)
if(_oz(z,0,e,s,gg)){oH5.wxVkey=1
var lI5=_mz(z,'view',['catchtouchend',1,'catchtouchstart',1,'class',2],[],e,s,gg)
var aJ5=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(lI5,aJ5)
_(oH5,lI5)
}
oH5.wxXCkey=1
oH5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_137";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_137();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.wxml'] = [$gwx65_XC_137, './waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.wxml'] = $gwx65_XC_137( './waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/airdrop-tips/airdrop-tips";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.js";define("waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../mt-app-adaptor.js"),i=t.Component,e=t.wx,a=require("../../../../api/analytics.js"),o=a.view,n=a.click,r=0,s=1,c=0;i({properties:{show:{type:Boolean,value:!1},airdropTipProps:Object},ready:function(){var t=this;this.data.show&&(o("b_waimai_0oqi4i20_mv",{coupons_status:0}),clearTimeout(r),this.setData({active:!0}),e.nextTick((function(){r=setTimeout((function(){return t.hide()}),3e3)})))},data:{active:!1},methods:{hide:function(){var t=this;this.setData({active:!1}),clearTimeout(s),s=setTimeout((function(){e.nextTick((function(){t.triggerEvent("hide")}))}),400)},goBannerLink:function(){n("b_waimai_0oqi4i20_mc",{coupons_status:0}),this.data.airdropTipProps.url&&e.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&webviewUrl="+encodeURIComponent(this.data.airdropTipProps.url)})},touchStart:function(t){c=t.touches[0].pageY},touchEnd:function(t){t.changedTouches[0].pageY-c<-10?this.hide():this.goBannerLink()}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.js'});require("waimai-mt/pages/index/components/airdrop-tips/airdrop-tips.js");