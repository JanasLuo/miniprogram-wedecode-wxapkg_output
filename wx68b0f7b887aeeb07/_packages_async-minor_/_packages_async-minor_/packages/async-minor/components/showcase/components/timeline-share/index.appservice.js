$gwx57_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_77 || [];
function gz$gwx57_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'image']],[[7],[3,'snapshotUrl']]])
Z([3,'none'])
Z([[2,'!'],[[7],[3,'snapshotUrl']]])
Z([[7],[3,'image']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_77=true;
var x=['./packages/async-minor/components/showcase/components/timeline-share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_77_1()
var c1R=_v()
_(r,c1R)
if(_oz(z,0,e,s,gg)){c1R.wxVkey=1
var o2R=_n('navigator')
_rz(z,o2R,'hoverClass',1,e,s,gg)
var l3R=_v()
_(o2R,l3R)
if(_oz(z,2,e,s,gg)){l3R.wxVkey=1
var a4R=_v()
_(l3R,a4R)
if(_oz(z,3,e,s,gg)){a4R.wxVkey=1
}
a4R.wxXCkey=1
}
else{l3R.wxVkey=2
}
l3R.wxXCkey=1
_(c1R,o2R)
}
c1R.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/showcase/components/timeline-share/index.wxml'] = [$gwx57_XC_77, './packages/async-minor/components/showcase/components/timeline-share/index.wxml'];else __wxAppCode__['packages/async-minor/components/showcase/components/timeline-share/index.wxml'] = $gwx57_XC_77( './packages/async-minor/components/showcase/components/timeline-share/index.wxml' );
	;__wxRoute = "packages/async-minor/components/showcase/components/timeline-share/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/showcase/components/timeline-share/index.js";define("packages/async-minor/components/showcase/components/timeline-share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+JRO",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"+JRO":function(e,a,i){i.r(a);var t=i("Fcif"),o=i("9gsa");Component({properties:{alias:String,kdtId:String,isHomePage:Boolean,timelineSnapshotInfo:Object},data:{title:"",image:"",snapshotUrl:"",shopName:"",logo:"",showHeight:700},attached(){var{alias:e,kdtId:a,isHomePage:i,timelineSnapshotInfo:s}=this.data,{cacheKey:l}=s||{},r={alias:e,kdt_id:a,pageType:i?"homepage":"micropage"};wx.showLoading(),Promise.all([Object(o.b)(r),l?Object(o.a)(Object(t.a)({},s,{kdt_id:a,otherParams:JSON.stringify({})})):Promise.resolve({})]).then(e=>{var[a,i]=e,{title:t="",image:o="",shopName:s="",logo:l="",shareInfo:r}=a||{};this.setData({title:t,image:o,shopName:s,logo:l,snapshotUrl:null!=r&&r.customizeStyle?"":(null==i?void 0:i.img)||o||""}),wx.hideLoading()}).catch(e=>{wx.hideLoading(),this.setData({image:"https://img01.yzcdn.cn/upload_files/2020/07/09/FhlA5R9G7Yw98g9DlgNclUuRZa3i.png"})})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/showcase/components/timeline-share/index.js'});require("packages/async-minor/components/showcase/components/timeline-share/index.js");