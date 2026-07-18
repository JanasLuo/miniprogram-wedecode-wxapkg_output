$gwx_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_45 || [];
function gz$gwx_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([a,[3,'i-class i-cell '],[[2,'?:'],[[7],[3,'isLastCell']],[1,'i-cell-last'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isLink']],[1,'i-cell-access'],[1,'']]])
Z([3,'icon'])
Z([3,'i-cell-bd'])
Z([[7],[3,'title']])
Z([[7],[3,'label']])
Z([3,'navigateTo'])
Z([3,'i-cell-ft'])
Z([[7],[3,'value']])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_45=true;
var x=['./dist/cell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_45_1()
var o03=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cA4=_n('slot')
_rz(z,cA4,'name',2,e,s,gg)
_(o03,cA4)
var oB4=_n('view')
_rz(z,oB4,'class',3,e,s,gg)
var lC4=_v()
_(oB4,lC4)
if(_oz(z,4,e,s,gg)){lC4.wxVkey=1
}
var aD4=_v()
_(oB4,aD4)
if(_oz(z,5,e,s,gg)){aD4.wxVkey=1
}
var tE4=_n('slot')
_(oB4,tE4)
lC4.wxXCkey=1
aD4.wxXCkey=1
_(o03,oB4)
var eF4=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var bG4=_v()
_(eF4,bG4)
if(_oz(z,8,e,s,gg)){bG4.wxVkey=1
}
else{bG4.wxVkey=2
var oH4=_n('slot')
_rz(z,oH4,'name',9,e,s,gg)
_(bG4,oH4)
}
bG4.wxXCkey=1
_(o03,eF4)
_(r,o03)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/cell/index.wxml'] = [$gwx_XC_45, './dist/cell/index.wxml'];else __wxAppCode__['dist/cell/index.wxml'] = $gwx_XC_45( './dist/cell/index.wxml' );
	;__wxRoute = "dist/cell/index";__wxRouteBegin = true;__wxAppCurrentFile__="dist/cell/index.js";define("dist/cell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof"),e="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)};Component({externalClasses:["i-class"],options:{multipleSlots:!0},relations:{"../cell-group/index":{type:"parent"}},properties:{title:{type:String},label:{type:String},value:{type:String},onlyTapFooter:{type:Boolean},isLink:{type:null,value:""},linkType:{type:String,value:"navigateTo"},url:{type:String,value:""}},data:{isLastCell:!0},methods:{navigateTo:function(){var t=this.data.url,i=e(this.data.isLink);this.triggerEvent("click",{}),this.data.isLink&&t&&"true"!==t&&"false"!==t&&("boolean"===i||"string"===i?-1!==["navigateTo","redirectTo","switchTab","reLaunch"].indexOf(this.data.linkType)?wx[this.data.linkType].call(wx,{url:t}):this.data.linkType:this.data.isLink)},handleTap:function(){this.data.onlyTapFooter||this.navigateTo()},updateIsLastCell:function(t){this.setData({isLastCell:t})}}});
},{isPage:false,isComponent:true,currentFile:'dist/cell/index.js'});require("dist/cell/index.js");