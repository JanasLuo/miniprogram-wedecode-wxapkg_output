$gwx1_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_14 || [];
function gz$gwx1_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'songs']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'onListItemClick'])
Z([3,'list-row'])
Z(z[1])
Z([[2,'?:'],[[2,'==='],[[7],[3,'listType']],[1,'Song']],[1,''],[1,'ordered']])
Z([3,'list-info-wrap'])
Z([[7],[3,'keyWord']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'list-person'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'listType']],[1,'Song']],[[2,'==='],[[6],[[7],[3,'item']],[3,'vip']],[1,1]]])
Z([3,'list-singer'])
Z([[2,'==='],[[7],[3,'listType']],[1,'Song']])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'name']])
Z(z[12])
Z([3,'onPickBtnClick'])
Z([3,'add-wrap'])
Z(z[1])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isPick']])
Z([[7],[3,'isPicked']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isPick']]])
Z(z[20])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_14=true;
var x=['./modules/aiquting/components/picksonglist/picksonglist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_14_1()
var oFD=_v()
_(r,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_mz(z,'view',['catchtap',2,'class',1,'data-id',2,'hoverClass',3],[],fID,oHD,gg)
var oND=_n('view')
_rz(z,oND,'class',6,fID,oHD,gg)
var lOD=_mz(z,'highlight',['key',7,'text',1],[],fID,oHD,gg)
_(oND,lOD)
var aPD=_n('view')
_rz(z,aPD,'class',9,fID,oHD,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,10,fID,oHD,gg)){tQD.wxVkey=1
}
var eRD=_n('view')
_rz(z,eRD,'class',11,fID,oHD,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,12,fID,oHD,gg)){bSD.wxVkey=1
var oTD=_mz(z,'highlight',['key',13,'text',1],[],fID,oHD,gg)
_(bSD,oTD)
}
else{bSD.wxVkey=2
}
bSD.wxXCkey=1
bSD.wxXCkey=3
_(aPD,eRD)
tQD.wxXCkey=1
_(oND,aPD)
_(oLD,oND)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,15,fID,oHD,gg)){cMD.wxVkey=1
var xUD=_mz(z,'view',['catchtap',16,'class',1,'data-id',2,'data-index',3,'data-ispick',4],[],fID,oHD,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,21,fID,oHD,gg)){oVD.wxVkey=1
}
else{oVD.wxVkey=2
var fWD=_v()
_(oVD,fWD)
if(_oz(z,22,fID,oHD,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,23,fID,oHD,gg)){cXD.wxVkey=1
}
fWD.wxXCkey=1
cXD.wxXCkey=1
}
oVD.wxXCkey=1
_(cMD,xUD)
}
cMD.wxXCkey=1
_(cJD,oLD)
return cJD
}
oFD.wxXCkey=4
_2z(z,0,xGD,e,s,gg,oFD,'item','index','{{item.id}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/picksonglist/picksonglist.wxml'] = [$gwx1_XC_14, './modules/aiquting/components/picksonglist/picksonglist.wxml'];else __wxAppCode__['modules/aiquting/components/picksonglist/picksonglist.wxml'] = $gwx1_XC_14( './modules/aiquting/components/picksonglist/picksonglist.wxml' );
	;__wxRoute = "modules/aiquting/components/picksonglist/picksonglist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/picksonglist/picksonglist.js";define("modules/aiquting/components/picksonglist/picksonglist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=n(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=(n(require("../../logic/Controller")),require("../../utils/util"));function n(e){return e&&e.__esModule?e:{default:e}}Component({properties:{songs:{type:Array},keyWord:{type:String},listType:{type:String},isPicked:{type:Boolean,value:!1}},data:{songid:"",showAdd:!1,addSong:[]},ready:function(){return r(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},methods:{onPickBtnClick:(0,i.throttle)((function(t){var r=t.currentTarget.dataset,i=(r.id,r.index),n=this.properties.songs[i];console.log("onListItemClick: pickSong",n),this.triggerEvent("listItemClick",e(e({},n),{},{index:i}))})),onListItemClick:(0,i.throttle)((function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,i=void 0===r?"":r,n=this.properties.listType;"Song"!==n&&this.triggerEvent("toDetail",{listType:n,id:i})}))},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"picksonglist"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/picksonglist/picksonglist.js'});require("modules/aiquting/components/picksonglist/picksonglist.js");