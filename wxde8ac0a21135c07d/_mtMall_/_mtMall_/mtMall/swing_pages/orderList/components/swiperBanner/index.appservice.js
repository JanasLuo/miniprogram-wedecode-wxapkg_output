$gwx96_XC_180=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_180 || [];
function gz$gwx96_XC_180_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_180_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_180_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_180_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([1,true])
Z([3,'handleTopage'])
Z([3,'onClickClose'])
Z([3,'handleSwiperItemMV'])
Z(z[1])
Z([1,'linear-gradient(129deg, #FFD000 5%, #FFBD00 88%)'])
Z([1,'rgba(0,0,0,0.10)'])
Z([1,8])
Z([1,600])
Z([1,110])
Z([1,16])
Z([3,'widthFix'])
Z([1,3000])
Z([[6],[[6],[[7],[3,'swiperData']],[1,0]],[3,'showCloseButton']])
Z([[7],[3,'swiperData']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_180_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_180_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_180=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_180=true;
var x=['./mtMall/swing_pages/orderList/components/swiperBanner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_180_1()
var aTEC=_v()
_(r,aTEC)
if(_oz(z,0,e,s,gg)){aTEC.wxVkey=1
var tUEC=_mz(z,'carousell-banner',['autoplay',1,'bind:onClick',1,'bind:onClose',2,'bind:onOnceSwiperItemChange',3,'circular',4,'dotActiveColor',5,'dotColor',6,'dotSize',7,'duration',8,'height',9,'imageBorderRadius',10,'imageMode',11,'interval',12,'showClose',13,'sourceData',14],[],e,s,gg)
_(aTEC,tUEC)
}
aTEC.wxXCkey=1
aTEC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_180";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_180();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/swing_pages/orderList/components/swiperBanner/index.wxml'] = [$gwx96_XC_180, './mtMall/swing_pages/orderList/components/swiperBanner/index.wxml'];else __wxAppCode__['mtMall/swing_pages/orderList/components/swiperBanner/index.wxml'] = $gwx96_XC_180( './mtMall/swing_pages/orderList/components/swiperBanner/index.wxml' );
	;__wxRoute = "mtMall/swing_pages/orderList/components/swiperBanner/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/swing_pages/orderList/components/swiperBanner/index.js";define("mtMall/swing_pages/orderList/components/swiperBanner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/navigate.js"),i=require("../../../../utils/util.js"),l="b_shangou_ol_sp_group_20a71j7m_mv",t="b_shangou_ol_sp_group_20a71j7m_mc";Component({properties:{swiperData:{type:Array,value:[]},lxParams:{type:Object,value:{}},display:{type:Boolean,value:!0}},data:{},methods:{onClickClose:function(){this.triggerEvent("clickClose")},handleTopage:function(l){var a,o=((null==this||null===(a=this.data)||void 0===a?void 0:a.lxParams)||{}).g_source,n=void 0===o?"":o,r=l.detail||{},s=r.index,u=(r.itemInfo||{}).linkUrl;(0,e.toPage)("navigateTo",u);var d={g_source:n,pic_content:u||"",index:s};this.triggerEvent("bannerClickSetTag",d),i.lxCore.lx.moduleClick(t,d)},handleSwiperItemMV:function(e){var t,a=(null==this||null===(t=this.data)||void 0===t?void 0:t.lxParams)||{},o=a.g_source,n=void 0===o?"":o,r=a.cid,s=e.detail||{},u=s.index,d=s.itemInfo;i.lxCore.lx.moduleView(l,{g_source:n||"",index:u,pic_content:(null==d?void 0:d.linkUrl)||""},{cid:r})}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/swing_pages/orderList/components/swiperBanner/index.js'});require("mtMall/swing_pages/orderList/components/swiperBanner/index.js");