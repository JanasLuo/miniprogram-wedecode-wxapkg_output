$gwx14_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_44 || [];
function gz$gwx14_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appUrl']])
Z([3,'callAppError'])
Z([3,'gotoApp'])
Z([3,'btn'])
Z([3,'launchApp'])
Z([a,[3,'width: '],[[7],[3,'width']],[3,'rpx; height: '],[[7],[3,'height']],[3,'rpx; padding: 0; line-height: '],[[7],[3,'height']],[3,'rpx; border-radius: '],[[7],[3,'borderRaius']],[3,'rpx; background:'],[[7],[3,'bgColor']],[3,' url('],[[7],[3,'textBgImg']],[3,');  color: '],[[7],[3,'textColor']],[3,';']])
Z([[7],[3,'textButton']])
Z([3,'img'])
Z([3,'scaleToFill'])
Z([[7],[3,'bgImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_44=true;
var x=['./lancer-async/components/mtpt-call-app-bg/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_44_1()
var oPP=_mz(z,'button',['appParameter',0,'binderror',1,'bindtap',1,'class',2,'openType',3,'style',4],[],e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,6,e,s,gg)){lQP.wxVkey=1
}
else{lQP.wxVkey=2
var aRP=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(lQP,aRP)
}
lQP.wxXCkey=1
lQP.wxXCkey=3
_(r,oPP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-call-app-bg/index.wxml'] = [$gwx14_XC_44, './lancer-async/components/mtpt-call-app-bg/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-call-app-bg/index.wxml'] = $gwx14_XC_44( './lancer-async/components/mtpt-call-app-bg/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-call-app-bg/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-call-app-bg/index.js";define("lancer-async/components/mtpt-call-app-bg/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{bgImage:String,gotoAppText:String,targetPage:String,lch:String,cid:String,width:Number,height:Number,borderRaius:Number,textButton:Boolean,textContent:String,bgColor:String,textColor:String,textBgImg:String,btnBid:String,lancer:Object},data:{appUrl:""},attached:function(){var t=this.data,e=t.targetPage,n=t.lch;this.setData({appUrl:"imeituan://www.meituan.com/web?notitlebar=1&wkwebview=1&singleton=1&url=".concat(encodeURIComponent(e),"&lch=").concat(n)})},methods:{gotoApp:function(){var t=this.data,e=t.btnBid,n=t.lancer;n&&n.lxReport({type:"MC",bid:e,val:{}})},callAppError:function(t){console.log(t.detail.errMsg)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-call-app-bg/index.js'});require("lancer-async/components/mtpt-call-app-bg/index.js");