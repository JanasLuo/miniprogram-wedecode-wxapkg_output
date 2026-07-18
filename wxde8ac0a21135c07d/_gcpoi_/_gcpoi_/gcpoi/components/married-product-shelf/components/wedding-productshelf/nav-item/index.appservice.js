$gwx49_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_26 || [];
function gz$gwx49_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'shelf-filter-nav-'],[[2,'?:'],[[2,'==='],[[7],[3,'level']],[1,1]],[1,'first'],[1,'second']]])
Z([[7],[3,'tabScrollLeft']])
Z([3,'true'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_26=true;
var x=['./gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_26_1()
var bSK=_mz(z,'scroll-view',['scrollWithAnimation',-1,'class',0,'scrollLeft',1,'scrollX',1],[],e,s,gg)
_(r,bSK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.wxml'] = [$gwx49_XC_26, './gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.wxml'];else __wxAppCode__['gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.wxml'] = $gwx49_XC_26( './gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.wxml' );
	;__wxRoute = "gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.js";define("gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0});Component({properties:{shelfNavTags:{type:Array,observer:"changeNavTags"},level:{type:Number,value:1},channel:{type:String,value:"mt"}},data:{activeTab:"",tabScrollLeft:0,windowWidth:t.getSystemInfoSync().windowWidth},methods:{changeNavTags:function(t){t&&t.length&&this.setData({activeTab:t[0].filterBtnId})},selectNav:function(t){var e=t.currentTarget.dataset.nav,a=t.detail.x,i=t.currentTarget.offsetLeft+a-this.data.windowWidth/2-30;i>t.currentTarget.offsetLeft&&(i=i-this.data.windowWidth/2-30),this.setData({activeTab:e.filterBtnId,tabScrollLeft:i||0}),this.triggerEvent("selectNav",t)}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.js'});require("gcpoi/components/married-product-shelf/components/wedding-productshelf/nav-item/index.js");