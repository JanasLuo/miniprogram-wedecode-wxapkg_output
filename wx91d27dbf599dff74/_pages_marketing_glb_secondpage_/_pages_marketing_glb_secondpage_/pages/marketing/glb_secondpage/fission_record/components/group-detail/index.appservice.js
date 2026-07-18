$gwx70_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx70_XC_1 || [];
function gz$gwx70_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'groupList']])
Z([3,'groupId'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'gotoActivePage'])
Z([a,[3,'group__detail '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'title']],[1,''],[1,'split']]])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx70_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx70_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx70_XC_1=true;
var x=['./pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx70_XC_1_1()
var cF=_v()
_(r,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,2,cI,oH,gg)){aL.wxVkey=1
}
var tM=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],cI,oH,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,6,cI,oH,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(oJ,tM)
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,0,hG,e,s,gg,cF,'item','index','groupId')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx70_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx70_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml'] = [$gwx70_XC_1, './pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml'];else __wxAppCode__['pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml'] = $gwx70_XC_1( './pages/marketing/glb_secondpage/fission_record/components/group-detail/index.wxml' );
	;__wxRoute = "pages/marketing/glb_secondpage/fission_record/components/group-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb_secondpage/fission_record/components/group-detail/index.js";define("pages/marketing/glb_secondpage/fission_record/components/group-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../common/index"),r=function(t){if(t&&t.__esModule)return t;var r={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(r[e]=t[e]);return r.default=t,r}(require("../../common/stream-constants")),e=require("../../util"),i={props:{groupList:Array,type:Number,rd:String,wxAvatarUrl:String},created:function(){},methods:{gotoActivePage:function(i){var o=i.currentTarget.dataset.index,n=0===this.type?this.rd+"24":this.rd+"28",a=0===this.type?"create":"jion",c=this.groupList[o],u=c.activeUrl,s=c.activityId,p=u+"&active_id="+s+"&group_id="+c.groupId+"&ref=my";(0,e.zwReportClick)(r.GROUP_HISTORY_GOTO_ACTIVITY,{activityid:s,click_pos:a}),(0,t.jump)({urls:[p],clickPtag:n})}}};new t.WqComponent(i);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb_secondpage/fission_record/components/group-detail/index.js'});require("pages/marketing/glb_secondpage/fission_record/components/group-detail/index.js");