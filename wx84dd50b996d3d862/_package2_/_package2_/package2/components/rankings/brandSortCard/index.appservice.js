$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cardTap'])
Z([3,'cardss'])
Z([[6],[[7],[3,'data']],[3,'seriesid']])
Z([[7],[3,'index']])
Z([[7],[3,'data']])
Z([3,'cardss__message__info__ top_slot_box'])
Z([3,'top'])
Z([3,'bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./package2/components/rankings/brandSortCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var lK=_mz(z,'view',['bindtap',0,'class',1,'data-id',1,'data-index',2,'data-item',3],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',5,e,s,gg)
var tM=_n('slot')
_rz(z,tM,'name',6,e,s,gg)
_(aL,tM)
var eN=_n('slot')
_rz(z,eN,'name',7,e,s,gg)
_(aL,eN)
_(lK,aL)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/brandSortCard/index.wxml'] = [$gwx6_XC_4, './package2/components/rankings/brandSortCard/index.wxml'];else __wxAppCode__['package2/components/rankings/brandSortCard/index.wxml'] = $gwx6_XC_4( './package2/components/rankings/brandSortCard/index.wxml' );
	;__wxRoute = "package2/components/rankings/brandSortCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/brandSortCard/index.js";define("package2/components/rankings/brandSortCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e;(e=require("../../../../requests/request"))&&e.__esModule;Component({options:{multipleSlots:!0},properties:{index:Number,data:{type:Object},clickId:String},data:{isIos:getApp().globalData.isIos},lifetimes:{attached:function(){}},methods:{cardTap:function(e){var t=e.currentTarget.dataset,a=t.id,i=t.item;getApp().AH_STAT.Event.stat("evt","click","auto_mini_rank_brand_enter_click",{brandid:a}),wx.navigateTo({url:"/car-package/pages/brand/index?id=".concat(a,"&name=").concat(i.seriesname)})}}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/brandSortCard/index.js'});require("package2/components/rankings/brandSortCard/index.js");