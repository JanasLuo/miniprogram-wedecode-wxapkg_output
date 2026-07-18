$gwx14_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_30 || [];
function gz$gwx14_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'width: 100%;'])
Z([[7],[3,'btnVisible']])
Z([3,'copy'])
Z([[6],[[7],[3,'btnOptions']],[3,'image']])
Z([a,[3,'width: '],[[6],[[7],[3,'btnOptions']],[3,'width']],[3,'rpx; height: '],[[6],[[7],[3,'btnOptions']],[3,'height']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_30=true;
var x=['./lancer-async/components/game-copy-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_30_1()
var x9K=_n('view')
_rz(z,x9K,'style',0,e,s,gg)
var fAL=_n('slot')
_(x9K,fAL)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,1,e,s,gg)){o0K.wxVkey=1
var cBL=_mz(z,'image',['bindtap',2,'src',1,'style',2],[],e,s,gg)
_(o0K,cBL)
}
o0K.wxXCkey=1
o0K.wxXCkey=3
_(r,x9K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/game-copy-text/index.wxml'] = [$gwx14_XC_30, './lancer-async/components/game-copy-text/index.wxml'];else __wxAppCode__['lancer-async/components/game-copy-text/index.wxml'] = $gwx14_XC_30( './lancer-async/components/game-copy-text/index.wxml' );
	;__wxRoute = "lancer-async/components/game-copy-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/game-copy-text/index.js";define("lancer-async/components/game-copy-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{btnVisible:{type:Boolean,value:!0},btnOptions:{type:Object},copySuccessText:{type:String,value:""},copyFailText:{type:String,value:""},isReadyCopy:{type:Boolean,value:!1},defaultText:{type:String,value:""},lancer:{type:Object}},attached:function(){var e=this;this.data.lancer.event.on("onCipherReady",(function(t){e.onCipherReady(t)}))},methods:{copy:function(t){var a=this.data,i=a.cipher,n=a.defaultText,o=a.copySuccessText,c=a.copyFailText,p="";t&&t.target?p=i||n:t&&"string"==typeof t&&(p=t||n),e.setClipboardData({_mt:{sceneToken:"pt-a1f549cff7d11768"},data:p,success:function(){e.showToast({title:o,icon:"none",duration:2e3})},fail:function(){e.showToast({title:c,icon:"none",duration:2e3})}})},onCipherReady:function(e){console.log("父组件接收到的消息",e),e&&e.cipher&&(this.data.isReadyCopy&&this.copy(e.cipher),this.setData({cipher:e.cipher}))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/game-copy-text/index.js'});require("lancer-async/components/game-copy-text/index.js");