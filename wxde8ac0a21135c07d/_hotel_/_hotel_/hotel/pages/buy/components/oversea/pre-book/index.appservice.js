$gwx35_XC_118=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_118 || [];
function gz$gwx35_XC_118_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_118_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_118_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_118_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'changeSelect'])
Z([3,'preBook'])
Z([[7],[3,'isSelectedStatus']])
Z([3,'36'])
Z([3,'margin-right: 12rpx;margin-top: 12rpx;'])
Z([3,'is-agreed'])
Z(z[3])
Z(z[4])
Z([3,'is-not-agreed'])
Z([[6],[[7],[3,'preBookCheckData']],[3,'uncheckNoteDesc']])
Z([3,'word-break: break-all;word-wrap: break-word;white-space: wrap;'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_118_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_118_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_118=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_118=true;
var x=['./hotel/pages/buy/components/oversea/pre-book/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_118_1()
var cLHB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hMHB=_v()
_(cLHB,hMHB)
if(_oz(z,2,e,s,gg)){hMHB.wxVkey=1
var oNHB=_mz(z,'ht-icon',['size',3,'style',1,'type',2],[],e,s,gg)
_(hMHB,oNHB)
}
else{hMHB.wxVkey=2
var cOHB=_mz(z,'ht-icon',['size',6,'style',1,'type',2],[],e,s,gg)
_(hMHB,cOHB)
}
var oPHB=_mz(z,'mp-html',['content',9,'style',1],[],e,s,gg)
_(cLHB,oPHB)
hMHB.wxXCkey=1
hMHB.wxXCkey=3
hMHB.wxXCkey=3
_(r,cLHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_118";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_118();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/buy/components/oversea/pre-book/index.wxml'] = [$gwx35_XC_118, './hotel/pages/buy/components/oversea/pre-book/index.wxml'];else __wxAppCode__['hotel/pages/buy/components/oversea/pre-book/index.wxml'] = $gwx35_XC_118( './hotel/pages/buy/components/oversea/pre-book/index.wxml' );
	;__wxRoute = "hotel/pages/buy/components/oversea/pre-book/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/buy/components/oversea/pre-book/index.js";define("hotel/pages/buy/components/oversea/pre-book/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),t="SELECTED";Component({properties:{preBookCheckData:{type:Object,value:{}},isSelected:{type:Boolean},reportParam:{type:Object,value:{}}},data:{isSelectedStatus:!1},lifetimes:{ready:function(){var t=this.data.reportParam,i=t.goodsId,o=t.poiId;e.Nifty.Core.lx.moduleView("b_hotel_55kqodc4_mv",{goods_id:i,poi_id:o})}},methods:{changeSelect:function(){var i=this.data.isSelectedStatus;this.setData({isSelectedStatus:!i}),this.triggerEvent(t,!i);var o=this.data.reportParam,a=o.goodsId,s=o.poiId,d=i?0:1;e.Nifty.Core.lx.click("b_hotel_55kqodc4_mc",{goods_id:a,poi_id:s,click_type:d})}},observers:{isSelected:function(e){this.setData({isSelectedStatus:e})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/buy/components/oversea/pre-book/index.js'});require("hotel/pages/buy/components/oversea/pre-book/index.js");