$gwx96_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_27 || [];
function gz$gwx96_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isShowImgBtn']]])
Z([3,'handleToTop'])
Z([a,[3,'gotop-btn '],[[7],[3,'extClass']],[3,' '],[[2,'?:'],[[7],[3,'hideStatus']],[1,''],[1,'show']],[3,' '],[[2,'?:'],[[7],[3,'fixedBottom']],[1,'fixed-bottom'],[1,'']]])
Z([a,[3,'z-index: '],[[7],[3,'zIndex']],[3,';']])
Z([3,'https://p0.meituan.net/scarlett/e3411a4d2ff6799656cd92d517174fd915847.png@116w_116h'])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_27=true;
var x=['./mtMall/components/goTop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_27_1()
var lSN=_v()
_(r,lSN)
if(_oz(z,0,e,s,gg)){lSN.wxVkey=1
}
else{lSN.wxVkey=2
var aTN=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var tUN=_n('image')
_rz(z,tUN,'src',4,e,s,gg)
_(aTN,tUN)
_(lSN,aTN)
}
lSN.wxXCkey=1
lSN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/goTop/index.wxml'] = [$gwx96_XC_27, './mtMall/components/goTop/index.wxml'];else __wxAppCode__['mtMall/components/goTop/index.wxml'] = $gwx96_XC_27( './mtMall/components/goTop/index.wxml' );
	;__wxRoute = "mtMall/components/goTop/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/goTop/index.js";define("mtMall/components/goTop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/context.js")),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("mtMall",{privacyMode:!0});Component({properties:{type:{type:String,value:"page"},hideStatus:{type:Boolean,value:!0},extClass:{type:String,value:""},zIndex:{type:Number,value:999},isShowImgBtn:{type:String,value:!1},duration:{type:Number,value:300}},options:{addGlobalClass:!0},data:{IS_CASTER:e.default.IS_CASTER},methods:{handleToTop:function(){var e=this.data.type;this.triggerEvent("goTop"),"page"===e&&t.pageScrollTo({scrollTop:0,duration:parseInt(this.data.duration,10)})}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/goTop/index.js'});require("mtMall/components/goTop/index.js");