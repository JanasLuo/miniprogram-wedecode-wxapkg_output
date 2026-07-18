$gwx3_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_30 || [];
function gz$gwx3_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'您暂时没有收藏任何车系'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_30=true;
var x=['./view/collect/component/series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_30_1()
var fIK=_v()
_(r,fIK)
if(_oz(z,0,e,s,gg)){fIK.wxVkey=1
}
else if(_oz(z,1,e,s,gg)){fIK.wxVkey=2
var cJK=_n('list-nodata')
_rz(z,cJK,'text',2,e,s,gg)
_(fIK,cJK)
}
fIK.wxXCkey=1
fIK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/series/index.wxml'] = [$gwx3_XC_30, './view/collect/component/series/index.wxml'];else __wxAppCode__['view/collect/component/series/index.wxml'] = $gwx3_XC_30( './view/collect/component/series/index.wxml' );
	;__wxRoute = "view/collect/component/series/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/series/index.js";define("view/collect/component/series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{pageLoading:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,i=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:i.length,checkedAll:t.length===i.length,checkedIds:i})}},changeEditing:function(t){if(t){var i=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:i})}},bindChange:function(t){var i=this,n=this.data.items,a=t.detail.value.map((function(e){return parseInt(e)})),r=n.map((function(t){return e(e({},t),{},{checked:a.indexOf(t.carnum)>=0})}));this.setData({items:r},(function(){i.triggerEvent("select",{checkedNum:a.length,checkedAll:n.length===a.length,checkedIds:a})}))},seriesClick:function(e){if(!this.data.isEditing){var t=e.currentTarget.dataset.item;this.triggerEvent("jump",{url:"/car-package/pages/series/index?seriesid=".concat(t.seriesid)})}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/series/index.js'});require("view/collect/component/series/index.js");