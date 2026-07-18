$gwx_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_25 || [];
function gz$gwx_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTouchend'])
Z([3,'handleMovableChange'])
Z([3,'handleTouchestart'])
Z([3,'content'])
Z([a,[3,'margin-left: '],[[7],[3,'margin']],[3,'px']])
Z([3,'handleSelectItem'])
Z([1,false])
Z([[7],[3,'item']])
Z([a,[3,'list.ditem_'],[[7],[3,'index']]])
Z(z[8][2])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_25=true;
var x=['./pages/want2see/modules/want2see-list/want-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_25_1()
var oFE=_mz(z,'view',['bindtouchend',0,'bindtouchmove',1,'bindtouchstart',1,'class',2,'style',3],[],e,s,gg)
var lGE=_mz(z,'perform-item',['catchtap',5,'currentCity',1,'data-item',2,'data-spm',3,'index',4,'item',5],[],e,s,gg)
_(oFE,lGE)
_(r,oFE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/want2see/modules/want2see-list/want-item/index.wxml'] = [$gwx_XC_25, './pages/want2see/modules/want2see-list/want-item/index.wxml'];else __wxAppCode__['pages/want2see/modules/want2see-list/want-item/index.wxml'] = $gwx_XC_25( './pages/want2see/modules/want2see-list/want-item/index.wxml' );
	;__wxRoute = "pages/want2see/modules/want2see-list/want-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/want2see/modules/want2see-list/want-item/index.js";define("pages/want2see/modules/want2see-list/want-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../lib/regenerator.js"));Component({properties:{item:{type:Object},index:{type:Number,default:-1}},data:{margin:0},methods:{handleTouchestart:function(e){this.initialTouchMoveX=e.changedTouches[0].clientX,this.initialTouchMoveY=e.changedTouches[0].clientY},handleMovableChange:function(e){if(!this.touchDirectionDectionLock){var t=e.changedTouches[0].clientX,i=t-this.initialTouchMoveX;if(!this.hasSecondTouchReistered){this.hasSecondTouchReistered=!0;var n=e.changedTouches[0].clientY-this.initialTouchMoveY;if(Math.abs(n)>Math.abs(i)-3)return void(this.touchDirectionDectionLock=!0)}if(!(Math.abs(i)<2)){this.initialTouchMoveX=t;var a=this.data.margin;(a+=i)>0?a=0:a<-66&&(a=-66),this.setData({margin:a})}}},handleTouchend:function(e){this.touchDirectionDectionLock=!1,this.hasSecondTouchReistered=void 0,console.log(e);var t=this.data.margin;t<=-33?t=-66:t>-33&&(t=0),this.setData({margin:t})},handleDeleteItem:function(e){console.log("in list delete",e);var t=e.currentTarget.dataset,i=t.index,n=t.item,a=t.spm;this.triggerEvent("OnDeleteItem",{index:i,item:n,spm:a}),this.setData({margin:0})},handleSelectItem:function(e){console.log("in list tapj",e);var t=e.currentTarget.dataset.item,i=e.currentTarget.dataset.spm;this.triggerEvent("OnSelectItem",{item:t,spm:i})}}});
},{isPage:false,isComponent:true,currentFile:'pages/want2see/modules/want2see-list/want-item/index.js'});require("pages/want2see/modules/want2see-list/want-item/index.js");