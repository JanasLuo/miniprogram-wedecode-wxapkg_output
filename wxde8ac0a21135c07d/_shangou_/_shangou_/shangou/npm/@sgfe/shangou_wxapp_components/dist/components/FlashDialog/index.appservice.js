$gwx56_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_81 || [];
function gz$gwx56_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'dialog'])
Z([[7],[3,'title']])
Z([[7],[3,'content']])
Z([[7],[3,'secondaryButtonText']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_81=true;
var x=['./shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_81_1()
var eV9=_v()
_(r,eV9)
if(_oz(z,0,e,s,gg)){eV9.wxVkey=1
var bW9=_n('view')
_rz(z,bW9,'class',1,e,s,gg)
var oX9=_v()
_(bW9,oX9)
if(_oz(z,2,e,s,gg)){oX9.wxVkey=1
}
var xY9=_v()
_(bW9,xY9)
if(_oz(z,3,e,s,gg)){xY9.wxVkey=1
}
var oZ9=_v()
_(bW9,oZ9)
if(_oz(z,4,e,s,gg)){oZ9.wxVkey=1
}
oX9.wxXCkey=1
xY9.wxXCkey=1
oZ9.wxXCkey=1
_(eV9,bW9)
}
eV9.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.wxml'] = [$gwx56_XC_81, './shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.wxml'];else __wxAppCode__['shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.wxml'] = $gwx56_XC_81( './shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.wxml' );
	;__wxRoute = "shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.js";define("shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{canceledOnTouchOutside:{type:Boolean,value:!0},title:String,content:String,primaryButtonText:{type:String,value:"确认"},secondaryButtonText:String},data:{show:!1},methods:{onSecondaryButtonClick:function(){this.triggerEvent("onSecondaryButtonClick")},onPrimaryButtonClick:function(){console.log(this.data),this.triggerEvent("onPrimaryButtonClick")},onMaskClick:function(t){console.log(t),this.properties.canceledOnTouchOutside&&this.onClose()},onOpen:function(){this.setData({show:!0})},onClose:function(){this.setData({show:!1}),this.triggerEvent("onCloseCallback")}}});
},{isPage:false,isComponent:true,currentFile:'shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.js'});require("shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashDialog/index.js");