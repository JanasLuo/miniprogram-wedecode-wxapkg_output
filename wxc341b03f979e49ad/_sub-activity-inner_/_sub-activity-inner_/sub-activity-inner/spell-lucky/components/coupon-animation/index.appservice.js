$gwx5_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_33 || [];
function gz$gwx5_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z(z[0])
Z([a,[3,'suprise-coupon-wrap common-dialog-mask '],[[2,'?:'],[[7],[3,'showCartoon']],[1,'start-cartoon'],[1,'']]])
Z([[6],[[7],[3,'activityInfo']],[3,'showDynamic']])
Z([[2,'!'],[[7],[3,'showCartoon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_33=true;
var x=['./sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_33_1()
var tMO=_v()
_(r,tMO)
if(_oz(z,0,e,s,gg)){tMO.wxVkey=1
}
var eNO=_v()
_(r,eNO)
if(_oz(z,1,e,s,gg)){eNO.wxVkey=1
var bOO=_mz(z,'view-catch',['catchtouchmove',-1,'class',2],[],e,s,gg)
var oPO=_v()
_(bOO,oPO)
if(_oz(z,3,e,s,gg)){oPO.wxVkey=1
var xQO=_v()
_(oPO,xQO)
if(_oz(z,4,e,s,gg)){xQO.wxVkey=1
}
xQO.wxXCkey=1
}
oPO.wxXCkey=1
_(eNO,bOO)
}
tMO.wxXCkey=1
eNO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml'] = [$gwx5_XC_33, './sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml'] = $gwx5_XC_33( './sub-activity-inner/spell-lucky/components/coupon-animation/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/coupon-animation/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/coupon-animation/index.js";define("sub-activity-inner/spell-lucky/components/coupon-animation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/mix.js")),i=e(require("../../view_click.js")),o={properties:{activityInfo:{type:Object,value:{}},baseInfo:{type:Object,value:{}},messageid:{type:String,value:""},activityUuid:{type:String,value:""},couponVo:{type:Object,value:{}},isShow:{type:Boolean,value:!1,observer:function(e){e&&this._lxViewClick("view","b_waimai_cufe1cho_mv")}}},observers:{},data:{showCartoon:!1,show:!0,isTurn:!1},methods:{onClick:function(){this._lxViewClick("click","b_waimai_cufe1cho_mc"),this.startCartoon()},startCartoon:function(){var e=this;this.setData({isTurn:!0}),setTimeout((function(){e.setData({showCartoon:!0}),e.triggerEvent("onLoadPageInfo"),setTimeout((function(){e.setData({isShow:!1}),e.triggerEvent("onCloseCartoon")}),1e3)}),1e3)}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(o,i.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/coupon-animation/index.js'});require("sub-activity-inner/spell-lucky/components/coupon-animation/index.js");