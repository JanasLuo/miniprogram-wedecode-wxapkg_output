$gwx3_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_32 || [];
function gz$gwx3_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([3,'bindChange'])
Z([3,'list__box'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isEditing']]],[[2,'>='],[[6],[[7],[3,'items']],[3,'length']],[1,10]]])
Z([[7],[3,'pageEnd']])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_32=true;
var x=['./view/collect/component/travel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_32_1()
var cMK=_v()
_(r,cMK)
if(_oz(z,0,e,s,gg)){cMK.wxVkey=1
var oNK=_mz(z,'checkbox-group',['bindchange',1,'class',1],[],e,s,gg)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,3,e,s,gg)){lOK.wxVkey=1
var aPK=_n('list-loading')
_rz(z,aPK,'isEnd',4,e,s,gg)
_(lOK,aPK)
}
lOK.wxXCkey=1
lOK.wxXCkey=3
_(cMK,oNK)
}
else if(_oz(z,5,e,s,gg)){cMK.wxVkey=2
var tQK=_n('list-nodata')
_rz(z,tQK,'text',6,e,s,gg)
_(cMK,tQK)
}
cMK.wxXCkey=1
cMK.wxXCkey=3
cMK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/travel/index.wxml'] = [$gwx3_XC_32, './view/collect/component/travel/index.wxml'];else __wxAppCode__['view/collect/component/travel/index.wxml'] = $gwx3_XC_32( './view/collect/component/travel/index.wxml' );
	;__wxRoute = "view/collect/component/travel/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/collect/component/travel/index.js";define("view/collect/component/travel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{pageLoading:{type:Boolean,value:!1},pageEnd:{type:Boolean,value:!1},isEditing:{type:Boolean,value:!1,observer:"changeEditing"},items:{type:Array,value:[],observer:"changeItems"}},data:{},methods:{changeItems:function(e){if(0!==e.length){var t=this.data.items,a=e.filter((function(e){return e.checked}));this.triggerEvent("select",{checkedNum:a.length,checkedAll:t.length===a.length,checkedIds:a})}},changeEditing:function(t){if(t){var a=this.data.items.map((function(t){return e(e({},t),{},{checked:!1})}));this.setData({items:a})}},bindChange:function(t){var a=this.data.items,i=t.detail.value.map((function(e){return parseInt(e)})),n=a.map((function(t){return e(e({},t),{},{checked:i.indexOf(t.favoriteId)>=0})}));this.setData({items:n},(function(){}))},itemClick:function(e){if(!this.data.isEditing){var t=e.currentTarget.dataset.item,a="",i=parseInt(t.topicType);0===i&&(a="/package2/pages/travel/index?id=".concat(t.objid)),4===i&&(a="/package2/pages/travel/strategy/index?id=".concat(t.objid)),this.triggerEvent("jump",{url:a})}}}});
},{isPage:false,isComponent:true,currentFile:'view/collect/component/travel/index.js'});require("view/collect/component/travel/index.js");