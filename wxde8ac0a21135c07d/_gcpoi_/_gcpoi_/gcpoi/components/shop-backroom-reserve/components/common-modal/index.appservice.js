$gwx49_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_48 || [];
function gz$gwx49_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'clickMask'])
Z([3,'myCatchTouch'])
Z([a,[3,'mask '],[[2,'?:'],[[7],[3,'isMaskCenter']],[1,'mask-center'],[1,'']]])
Z([[2,'!'],[[7],[3,'isMaskCenter']]])
Z([3,'stopPropagation'])
Z([3,'modal-content'])
Z(z[5])
Z([3,'modal-content modal-content-center'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_48=true;
var x=['./gcpoi/components/shop-backroom-reserve/components/common-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_48_1()
var o2X=_v()
_(r,o2X)
if(_oz(z,0,e,s,gg)){o2X.wxVkey=1
var x3X=_mz(z,'view',['catchtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var o4X=_v()
_(x3X,o4X)
if(_oz(z,4,e,s,gg)){o4X.wxVkey=1
var f5X=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var c6X=_n('slot')
_(f5X,c6X)
_(o4X,f5X)
}
else{o4X.wxVkey=2
var h7X=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var o8X=_n('slot')
_(h7X,o8X)
_(o4X,h7X)
}
o4X.wxXCkey=1
_(o2X,x3X)
}
o2X.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/shop-backroom-reserve/components/common-modal/index.wxml'] = [$gwx49_XC_48, './gcpoi/components/shop-backroom-reserve/components/common-modal/index.wxml'];else __wxAppCode__['gcpoi/components/shop-backroom-reserve/components/common-modal/index.wxml'] = $gwx49_XC_48( './gcpoi/components/shop-backroom-reserve/components/common-modal/index.wxml' );
	;__wxRoute = "gcpoi/components/shop-backroom-reserve/components/common-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/shop-backroom-reserve/components/common-modal/index.js";define("gcpoi/components/shop-backroom-reserve/components/common-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1},isMaskCenter:{type:Boolean,value:!1},title:{type:String,value:""},isIphoneX:{type:Boolean,value:!1}},data:{},methods:{clickMask:function(){this.setData({show:!1})},myStopPropagation:function(){},myCatchTouch:function(){return!1},cancel:function(){this.setData({show:!1}),this.triggerEvent("cancel")},confirm:function(){this.setData({show:!1}),this.triggerEvent("confirm")}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/shop-backroom-reserve/components/common-modal/index.js'});require("gcpoi/components/shop-backroom-reserve/components/common-modal/index.js");