$gwx23_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_32 || [];
function gz$gwx23_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'tabChange'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'current']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([a,[3,' '],[[2,'!='],[[7],[3,'pageType']],[1,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_32=true;
var x=['./pages/mendian_taro/components/sort/sort.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_32_1()
var oVK=_v()
_(r,oVK)
var fWK=function(hYK,cXK,oZK,gg){
var o2K=_mz(z,'view',['catchtap',2,'class',1,'data-index',2,'data-type',3],[],hYK,cXK,gg)
var l3K=_v()
_(o2K,l3K)
if(_oz(z,6,hYK,cXK,gg)){l3K.wxVkey=1
}
l3K.wxXCkey=1
_(oZK,o2K)
return oZK
}
oVK.wxXCkey=2
_2z(z,0,fWK,e,s,gg,oVK,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/sort/sort.wxml'] = [$gwx23_XC_32, './pages/mendian_taro/components/sort/sort.wxml'];else __wxAppCode__['pages/mendian_taro/components/sort/sort.wxml'] = $gwx23_XC_32( './pages/mendian_taro/components/sort/sort.wxml' );
	;__wxRoute = "pages/mendian_taro/components/sort/sort";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/sort/sort.js";define("pages/mendian_taro/components/sort/sort.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/util");new(require("../../../../bases/component").JDComponent)({properties:{id:String,current:{type:Number,value:0},priceSort:{type:String,value:""},size:{type:String,value:""}},data:{tabs:[{type:"default",name:"综合"},{type:"sales",name:"销量"},{type:"price",name:"价格"}]},attached:function(){this.triggerEvent("init",{id:this.data.id})},methods:{tabChange:(0,t.throttle)(function(t){var e=t.currentTarget.dataset,r=e.index,a=e.type,i=this.data.priceSort,n="desc";if("price"==a)n=i="asc"==i?"desc":"asc";else if(i="",n="desc",this.data.current==r)return;this.setData({current:r,priceSort:i}),this.triggerEvent("tabChange",{sortType:a,sortRule:n,current:r})},300)}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/sort/sort.js'});require("pages/mendian_taro/components/sort/sort.js");