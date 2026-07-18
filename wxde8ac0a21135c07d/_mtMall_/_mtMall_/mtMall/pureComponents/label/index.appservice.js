$gwx96_XC_151=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_151 || [];
function gz$gwx96_XC_151_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_151_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_151_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_151_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'label'])
Z([[7],[3,'iconCode']])
Z([3,'icon'])
Z([3,'label-text'])
Z([a,[3,'color: '],[[7],[3,'fontColor']],[3,'; font-size:'],[[7],[3,'fontSize']],[3,'rpx; font-weight:'],[[7],[3,'fontWeight']],[3,'; font-family:'],[[7],[3,'fontFamily']]])
Z([[7],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_151_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_151_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_151=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_151=true;
var x=['./mtMall/pureComponents/label/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_151_1()
var cG4B=_n('view')
_rz(z,cG4B,'class',0,e,s,gg)
var oH4B=_v()
_(cG4B,oH4B)
if(_oz(z,1,e,s,gg)){oH4B.wxVkey=1
}
else{oH4B.wxVkey=2
var lI4B=_n('slot')
_rz(z,lI4B,'name',2,e,s,gg)
_(oH4B,lI4B)
}
var aJ4B=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var tK4B=_v()
_(aJ4B,tK4B)
if(_oz(z,5,e,s,gg)){tK4B.wxVkey=1
}
else{tK4B.wxVkey=2
var eL4B=_n('slot')
_(tK4B,eL4B)
}
tK4B.wxXCkey=1
_(cG4B,aJ4B)
oH4B.wxXCkey=1
_(r,cG4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_151";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_151();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/pureComponents/label/index.wxml'] = [$gwx96_XC_151, './mtMall/pureComponents/label/index.wxml'];else __wxAppCode__['mtMall/pureComponents/label/index.wxml'] = $gwx96_XC_151( './mtMall/pureComponents/label/index.wxml' );
	;__wxRoute = "mtMall/pureComponents/label/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/pureComponents/label/index.js";define("mtMall/pureComponents/label/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0},properties:{content:{type:String,value:""},showBorder:{type:Boolean,value:!1},bgColor:{type:String,value:""},border:{type:String,value:""},borderRadius:{type:String,value:"4rpx"},labelPadding:{type:String,value:"2rpx 6rpx"},containerCustomStyle:{type:Object,value:{},observer:"handleContainerCustomStyleChange"},fontColor:{type:String,value:"#222426"},fontSize:{type:Number,value:22},fontWeight:{type:Number,value:400},fontFamily:{type:String,value:"PingFangSC-Regular"},iconCode:{type:String,value:""},iconColor:{type:String,value:"#D8D8D8"},iconSize:{type:Number,value:22},iconGap:{type:String,value:""}},data:{containerCustomStyles:""},methods:{handleContainerCustomStyleChange:function(e){var t=Object.keys(e).reduce((function(t,n){return"".concat(t?"".concat(t," "):"").concat(n,": ").concat(e[n],";")}),"");this.setData({containerCustomStyles:t})}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/pureComponents/label/index.js'});require("mtMall/pureComponents/label/index.js");