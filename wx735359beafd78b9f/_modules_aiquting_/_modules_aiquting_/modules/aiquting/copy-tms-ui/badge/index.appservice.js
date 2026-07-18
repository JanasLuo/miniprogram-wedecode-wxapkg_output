$gwx1_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_20 || [];
function gz$gwx1_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tms-badge-container container-class'])
Z([3,'onClick'])
Z([a,[3,'tms-badge-body '],[[2,'?:'],[[7],[3,'dotMode']],[1,'dot-mode'],[[2,'?:'],[[7],[3,'image']],[1,'image-mode'],[1,'text-mode']]],[3,' '],[[7],[3,'innerPosition']]])
Z([[7],[3,'customStyle']])
Z([3,'badge'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_20=true;
var x=['./modules/aiquting/copy-tms-ui/badge/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_20_1()
var cPE=_n('view')
_rz(z,cPE,'class',0,e,s,gg)
var hQE=_n('slot')
_(cPE,hQE)
var oRE=_mz(z,'view',['bind:tap',1,'class',1,'style',2],[],e,s,gg)
var cSE=_n('slot')
_rz(z,cSE,'name',4,e,s,gg)
_(oRE,cSE)
_(cPE,oRE)
_(r,cPE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/badge/index.wxml'] = [$gwx1_XC_20, './modules/aiquting/copy-tms-ui/badge/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/badge/index.wxml'] = $gwx1_XC_20( './modules/aiquting/copy-tms-ui/badge/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/badge/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/badge/index.js";define("modules/aiquting/copy-tms-ui/badge/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0,addGlobalClass:!0,virtualHost:!0},properties:{count:{type:Number,value:null},overflowAnchor:{type:Number,value:999},customStyle:{type:String,value:""},image:{type:String,value:""},text:{type:String,value:""},dotMode:{type:Boolean,value:!1}},data:{showCount:"",imageWidth:0,imageHeight:16,innerPosition:"right-top"},attached:function(){},methods:{onClick:function(){this.triggerEvent("click")},update:function(){var t=this.data,e=t.count,o=t.overflowAnchor;this.setData({showCount:e>o?"".concat(o,"+"):"".concat(e)})},imageLoaded:function(t){var e=t.detail.width/t.detail.height;this.setData({imageWidth:Math.round(e*this.data.imageHeight)})}},observers:{"count,overflowAnchor":function(){this.update()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onClick",type:"bind:tap"},{name:"imageLoaded",type:"bind:load"}],tmsComponentName:"badge"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/badge/index.js'});require("modules/aiquting/copy-tms-ui/badge/index.js");