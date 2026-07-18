$gwx56_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_2 || [];
function gz$gwx56_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'imgUrl']]]])
Z([3,'onBoxClick'])
Z([3,'box-img'])
Z([3,'false'])
Z([3,'aspectFit'])
Z([[7],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_2=true;
var x=['./shangou/components/activity-float-entrance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_2_1()
var o2D=_v()
_(r,o2D)
if(_oz(z,0,e,s,gg)){o2D.wxVkey=1
var l3D=_mz(z,'image',['bindtap',1,'class',1,'lazyLoad',2,'mode',3,'src',4],[],e,s,gg)
_(o2D,l3D)
}
o2D.wxXCkey=1
o2D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/activity-float-entrance/index.wxml'] = [$gwx56_XC_2, './shangou/components/activity-float-entrance/index.wxml'];else __wxAppCode__['shangou/components/activity-float-entrance/index.wxml'] = $gwx56_XC_2( './shangou/components/activity-float-entrance/index.wxml' );
	;__wxRoute = "shangou/components/activity-float-entrance/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/activity-float-entrance/index.js";define("shangou/components/activity-float-entrance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../app.js"));var t=require("../../adapter/index.js"),e=require("../../api/analytics.js").event,i=t.wxAPI.navigateTo;Component({properties:{imgUrl:{type:String,default:"https://img.meituan.net/sgbanner/9acf94639879a5b3788e8b3e28d090e879348.jpg@!style1"},activityUrl:{type:String,default:""},activityId:{type:String,default:""},stid:{type:String,default:""}},ready:function(){var t=this.data,i=t.activityId,a=t.stid;e({val_bid:"b_waimai_sg_b7z4qadu_mv",event_type:"view",val_lab:{activity_id:i,stid:a}})},methods:{onBoxClick:function(){var t=this.data,a=t.activityUrl,r=t.activityId,d=t.stid;e({val_bid:"b_waimai_sg_b7z4qadu_mc",event_type:"click",val_lab:{activity_id:r,stid:d}}),a&&i({url:"".concat("/pages/web-view/web-view","?redirectUrl=").concat(encodeURIComponent(a)),notNeedAdapter:!1})}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/activity-float-entrance/index.js'});require("shangou/components/activity-float-entrance/index.js");