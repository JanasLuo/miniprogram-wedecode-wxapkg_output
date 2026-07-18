$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var aDB=_n('slot')
_(r,aDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'] = [$gwx3_XC_3, './packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'] = $gwx3_XC_3( './packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/dropdown-menu/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js";define("packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("3HJW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3HJW":function(e,t,a){a.r(t);var r=a("py6f"),i=a("NeL/"),o=a("6MKc"),d=[];Object(r.a)({field:!0,classes:["title-class"],relation:Object(i.a)("dropdown-item",function(){this.updateItemListData()}),props:{activeColor:{type:String,observer:"updateChildrenData"},overlay:{type:Boolean,value:!0,observer:"updateChildrenData"},zIndex:{type:Number,value:10},duration:{type:Number,value:200,observer:"updateChildrenData"},direction:{type:String,value:"down",observer:"updateChildrenData"},safeAreaTabBar:{type:Boolean,value:!1},closeOnClickOverlay:{type:Boolean,value:!0,observer:"updateChildrenData"},closeOnClickOutside:{type:Boolean,value:!0}},data:{itemListData:[]},beforeCreate(){var{windowHeight:e}=Object(o.e)();this.windowHeight=e,d.push(this)},destroyed(){d=d.filter(e=>e!==this)},methods:{updateItemListData(){this.setData({itemListData:this.children.map(e=>e.data)})},updateChildrenData(){this.children.forEach(e=>{e.updateDataFromParent()})},toggleItem(e){this.children.forEach((t,a)=>{var{showPopup:r}=t.data;a===e?t.toggle():r&&t.toggle(!1,{immediate:!0})})},close(){this.children.forEach(e=>{e.toggle(!1,{immediate:!0})})},getChildWrapperStyle(){var{zIndex:e,direction:t}=this.data;return Object(o.d)(this,".van-dropdown-menu").then(a=>{var{top:r=0,bottom:i=0}=a,d="down"===t?i:this.windowHeight-r,s="z-index: "+e+";";return s+="down"===t?"top: "+Object(o.a)(d)+";":"bottom: "+Object(o.a)(d)+";"})},onTitleTap(e){var{index:t}=e.currentTarget.dataset;this.children[t].data.disabled||(d.forEach(e=>{e&&e.data.closeOnClickOutside&&e!==this&&e.close()}),this.toggleItem(t))}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js'});require("packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js");