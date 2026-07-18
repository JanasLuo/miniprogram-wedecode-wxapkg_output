$gwx83_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_46 || [];
function gz$gwx83_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card'])
Z([a,[3,'top:'],[[7],[3,'statusBarTop']],[3,'px; width: '],[[7],[3,'statusBarWidth']],[3,'px']])
Z([[2,'!=='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,0]])
Z([3,'anchor-card'])
Z([[7],[3,'live']])
Z([[7],[3,'viewer']])
Z([a,[3,'idCard '],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,0]],[[6],[[7],[3,'live']],[3,'liveId']]],[1,'noAnchor']]])
Z([[6],[[7],[3,'pullFlow']],[3,'liveId']])
Z([a,[3,'left: '],[[7],[3,'idCardLeft']],[3,'px;top: '],[[7],[3,'idCardTop']],z[1][5]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_46=true;
var x=['./pages/jd_live/components/statusBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_46_1()
var fOL=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,2,e,s,gg)){cPL.wxVkey=1
var hQL=_mz(z,'anchor-card',['class',3,'live',1,'viewer',2],[],e,s,gg)
_(cPL,hQL)
}
var oRL=_mz(z,'id-card',['class',6,'liveId',1,'style',2],[],e,s,gg)
_(fOL,oRL)
cPL.wxXCkey=1
cPL.wxXCkey=3
_(r,fOL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/statusBar/index.wxml'] = [$gwx83_XC_46, './pages/jd_live/components/statusBar/index.wxml'];else __wxAppCode__['pages/jd_live/components/statusBar/index.wxml'] = $gwx83_XC_46( './pages/jd_live/components/statusBar/index.wxml' );
	;__wxRoute = "pages/jd_live/components/statusBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/statusBar/index.js";define("pages/jd_live/components/statusBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../utils/jumpUtils"));new e.JDComponent({properties:{showId:{type:Boolean,value:!1},showAnchor:{type:Boolean,value:!1},pullFlow:{type:Object,value:{}},live:{type:Object,value:{}},viewer:{type:Number,value:0}},data:{statusBarTop:0,idCardTop:0,idCardLeft:0},attached:function(){var e=wx.getMenuButtonBoundingClientRect(),t=e.top,a=e.width,o=e.left,u=e.height,r=Math.round(a/2)+o;this.setData({statusBarTop:t-3,statusBarWidth:o-6,idCardLeft:r,idCardTop:u+9})},methods:{goBack:function(){getCurrentPages().length>1?t.default.navigateBack({delta:1}):t.default.redirectToHome()}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/statusBar/index.js'});require("pages/jd_live/components/statusBar/index.js");