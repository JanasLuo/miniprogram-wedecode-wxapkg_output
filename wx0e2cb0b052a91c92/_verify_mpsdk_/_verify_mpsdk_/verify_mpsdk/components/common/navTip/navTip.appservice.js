$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_3 || [];
function gz$gwx0_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[7],[3,'stepList']])
Z([3,'item'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'stepList']],[3,'length']],[1,1]]],[1,false],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./verify_mpsdk/components/common/navTip/navTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,3,fS,oR,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
return cT
}
oP.wxXCkey=2
_2z(z,1,xQ,e,s,gg,oP,'item','index','item')
}
bO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/common/navTip/navTip.wxml'] = [$gwx0_XC_3, './verify_mpsdk/components/common/navTip/navTip.wxml'];else __wxAppCode__['verify_mpsdk/components/common/navTip/navTip.wxml'] = $gwx0_XC_3( './verify_mpsdk/components/common/navTip/navTip.wxml' );
	;__wxRoute = "verify_mpsdk/components/common/navTip/navTip";__wxRouteBegin = true;__wxAppCurrentFile__="verify_mpsdk/components/common/navTip/navTip.js";define("verify_mpsdk/components/common/navTip/navTip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../utils/constant");Component({properties:{stepList:{type:Array,value:[]},navTipTitle:{type:Object,value:null},theme:{type:String,value:"theme-green"},visible:{type:Boolean,value:!0},isShowBlock:{type:Boolean,value:!1},cmsConfig:{type:Object,value:null},curPage:{type:Number,optionalTypes:[Number,String],value:null,observers:function(e){console.log("observers",e)}}},data:{curIndex:0},observers:{curPage:(e=n(t().mark((function e(n){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n&&this.getCurrentIndex(n);case 1:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)})},lifetimes:{created:function(){console.log("created",this.data.cmsConfig)},attached:function(){console.log("attached")},detached:function(){console.log("detached")},ready:function(){console.log("ready"),this.initData()}},methods:{initData:function(){var e=this;return n(t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("initData"),t.next=3,e.getCurrentIndex();case 3:case"end":return t.stop()}}),n)})))()},getCurrentIndex:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.data.curPage;e&&(e=r.flowType[e],e=this.data.stepList.indexOf(e),this.setData({curIndex:e}),this.triggerEvent("getCurrentIndex",{index:e}))}}});
},{isPage:false,isComponent:true,currentFile:'verify_mpsdk/components/common/navTip/navTip.js'});require("verify_mpsdk/components/common/navTip/navTip.js");