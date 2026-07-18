$gwx78_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_67 || [];
function gz$gwx78_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'projectList']],[3,'length']],[[7],[3,'hasAudioDeal']]],[[2,'!'],[[6],[[7],[3,'hiddenConfig']],[3,'guidance']]]])
Z([3,'onLaunchtap'])
Z([[7],[3,'canLaunchApp']])
Z([[7],[3,'poiId']])
Z([[7],[3,'shopuuid']])
Z([[2,'!'],[[7],[3,'hasAudioDeal']]])
Z([3,'app-launch'])
Z([[2,'>='],[[6],[[7],[3,'projectList']],[3,'length']],[1,2]])
Z([3,'guidance'])
Z([[2,'>'],[[6],[[7],[3,'projectList']],[3,'length']],[1,3]])
Z([3,'project'])
Z([[7],[3,'projectList']])
Z([[7],[3,'index']])
Z([3,'gotoProject'])
Z([a,[3,'projects--item '],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'projectList']],[3,'length']],[1,3]],[1,'projects--item_sm'],[1,'projects--item_lg']]])
Z(z[12])
Z([[7],[3,'project']])
Z([a,[3,'projects--item--basic '],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'projectList']],[3,'length']],[1,3]],[1,'projects--item--basic_sm'],[1,'projects--item--basic_lg']]])
Z([[2,'!'],[[6],[[7],[3,'project']],[3,'parentPoi']]])
Z([3,'projects--item--tag'])
Z([[2,'&&'],[[6],[[7],[3,'project']],[3,'typeTag']],[[6],[[6],[[7],[3,'project']],[3,'typeTag']],[3,'title']]])
Z([[6],[[7],[3,'project']],[3,'imageTag']])
Z([[6],[[7],[3,'project']],[3,'parentPoi']])
Z([3,'projects--item--img'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'projectList']],[[7],[3,'index']]],[3,'imageUrl']])
Z([[2,'&&'],[[6],[[7],[3,'project']],[3,'recommendCount']],[[2,'!'],[[6],[[7],[3,'project']],[3,'parentPoi']]]])
Z(z[13])
Z([3,'guidance-single'])
Z([3,'0'])
Z([[6],[[7],[3,'projectList']],[1,0]])
Z([[2,'&&'],[[6],[[7],[3,'projectList']],[1,0]],[[6],[[6],[[7],[3,'projectList']],[1,0]],[3,'parentPoi']]])
Z(z[10])
Z([[2,'!'],[[6],[[6],[[7],[3,'projectList']],[1,0]],[3,'parentPoi']]])
Z([[6],[[6],[[7],[3,'projectList']],[1,0]],[3,'imageTag']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'projectList']],[1,0]],[3,'recommendCount']],[[2,'!'],[[6],[[6],[[7],[3,'projectList']],[1,0]],[3,'parentPoi']]]])
Z([3,'project--img'])
Z(z[24])
Z([[6],[[6],[[7],[3,'projectList']],[1,0]],[3,'imageUrl']])
Z([3,'jumpToAudioList'])
Z([3,'guidance-audio'])
Z(z[6])
Z([3,'guidance-audio-left'])
Z([3,'guidance-audio-left--play'])
Z(z[24])
Z([3,'https://p0.meituan.net/travelcube/004bff38bf35a7adb32df6c7599ef6e41960.png'])
Z([3,'guidance-audio-left--img'])
Z(z[24])
Z([[6],[[7],[3,'audioTour']],[3,'headImg']])
Z([3,'guidance-audio-headset'])
Z(z[24])
Z([3,'https://p1.meituan.net/travelcube/dddbc36e4c33f5ffbf9e45e5f7c06c84881.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_67=true;
var x=['./ticket/mpvue-pages/pages/poi/components/guidance/guidance.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_67_1()
var oVR=_v()
_(r,oVR)
if(_oz(z,0,e,s,gg)){oVR.wxVkey=1
var fWR=_mz(z,'launch-mask',['bind:launchtap',1,'canLaunchApp',1,'poiId',2,'shopUuid',3],[],e,s,gg)
var cXR=_v()
_(fWR,cXR)
if(_oz(z,5,e,s,gg)){cXR.wxVkey=1
var hYR=_n('view')
_rz(z,hYR,'slot',6,e,s,gg)
var oZR=_v()
_(hYR,oZR)
if(_oz(z,7,e,s,gg)){oZR.wxVkey=1
var c1R=_n('view')
_rz(z,c1R,'class',8,e,s,gg)
var o2R=_v()
_(c1R,o2R)
if(_oz(z,9,e,s,gg)){o2R.wxVkey=1
}
var l3R=_v()
_(c1R,l3R)
var a4R=function(e6R,t5R,b7R,gg){
var x9R=_mz(z,'view',['bindtap',13,'class',1,'data-index',2,'data-project',3],[],e6R,t5R,gg)
var o0R=_n('view')
_rz(z,o0R,'class',17,e6R,t5R,gg)
var fAS=_v()
_(o0R,fAS)
if(_oz(z,18,e6R,t5R,gg)){fAS.wxVkey=1
var oDS=_n('view')
_rz(z,oDS,'class',19,e6R,t5R,gg)
var cES=_v()
_(oDS,cES)
if(_oz(z,20,e6R,t5R,gg)){cES.wxVkey=1
}
var oFS=_v()
_(oDS,oFS)
if(_oz(z,21,e6R,t5R,gg)){oFS.wxVkey=1
}
cES.wxXCkey=1
oFS.wxXCkey=1
_(fAS,oDS)
}
var cBS=_v()
_(o0R,cBS)
if(_oz(z,22,e6R,t5R,gg)){cBS.wxVkey=1
}
var lGS=_mz(z,'image',['class',23,'mode',1,'src',2],[],e6R,t5R,gg)
_(o0R,lGS)
var hCS=_v()
_(o0R,hCS)
if(_oz(z,26,e6R,t5R,gg)){hCS.wxVkey=1
}
fAS.wxXCkey=1
cBS.wxXCkey=1
hCS.wxXCkey=1
_(x9R,o0R)
_(b7R,x9R)
return b7R
}
l3R.wxXCkey=4
_2z(z,11,a4R,e,s,gg,l3R,'project','index','{{index}}')
o2R.wxXCkey=1
_(oZR,c1R)
}
else{oZR.wxVkey=2
var aHS=_mz(z,'view',['bindtap',27,'class',1,'data-index',2,'data-project',3],[],e,s,gg)
var tIS=_v()
_(aHS,tIS)
if(_oz(z,31,e,s,gg)){tIS.wxVkey=1
}
var eJS=_n('view')
_rz(z,eJS,'class',32,e,s,gg)
var bKS=_v()
_(eJS,bKS)
if(_oz(z,33,e,s,gg)){bKS.wxVkey=1
var xMS=_v()
_(bKS,xMS)
if(_oz(z,34,e,s,gg)){xMS.wxVkey=1
}
xMS.wxXCkey=1
}
var oLS=_v()
_(eJS,oLS)
if(_oz(z,35,e,s,gg)){oLS.wxVkey=1
}
var oNS=_mz(z,'image',['class',36,'mode',1,'src',2],[],e,s,gg)
_(eJS,oNS)
bKS.wxXCkey=1
oLS.wxXCkey=1
_(aHS,eJS)
tIS.wxXCkey=1
_(oZR,aHS)
}
oZR.wxXCkey=1
oZR.wxXCkey=3
oZR.wxXCkey=3
_(cXR,hYR)
}
else{cXR.wxVkey=2
var fOS=_mz(z,'view',['bindtap',39,'class',1,'slot',2],[],e,s,gg)
var cPS=_n('view')
_rz(z,cPS,'class',42,e,s,gg)
var hQS=_mz(z,'image',['class',43,'mode',1,'src',2],[],e,s,gg)
_(cPS,hQS)
var oRS=_mz(z,'image',['class',46,'mode',1,'src',2],[],e,s,gg)
_(cPS,oRS)
_(fOS,cPS)
var cSS=_mz(z,'image',['class',49,'mode',1,'src',2],[],e,s,gg)
_(fOS,cSS)
_(cXR,fOS)
}
cXR.wxXCkey=1
cXR.wxXCkey=3
cXR.wxXCkey=3
_(oVR,fWR)
}
oVR.wxXCkey=1
oVR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/mpvue-pages/pages/poi/components/guidance/guidance.wxml'] = [$gwx78_XC_67, './ticket/mpvue-pages/pages/poi/components/guidance/guidance.wxml'];else __wxAppCode__['ticket/mpvue-pages/pages/poi/components/guidance/guidance.wxml'] = $gwx78_XC_67( './ticket/mpvue-pages/pages/poi/components/guidance/guidance.wxml' );
	;__wxRoute = "ticket/mpvue-pages/pages/poi/components/guidance/guidance";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/mpvue-pages/pages/poi/components/guidance/guidance.js";define("ticket/mpvue-pages/pages/poi/components/guidance/guidance.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../data-source")),i=a(require("../../../../../common/WXAPI")),t=a(require("../../mge"));function a(e){return e&&e.__esModule?e:{default:e}}var d=global.TripLibs.qs;Component({properties:{poiId:{type:[Number,String],observer:function(e){e&&this.getGuidances()}},shopuuid:{type:String,observer:function(e){e&&this.getGuidances()}},canLaunchApp:{type:Boolean,value:!1},hiddenConfig:{type:Object}},data:{title:"游玩指南",titleSufix:"",moreText:"查看更多",listUrl:"",projectList:[],audioTour:{},hasAudioDeal:!1,dealId:null,guideType:0},methods:{getGuidances:function(){var i=this;if(this.data.hiddenConfig&&this.data.hiddenConfig.guidance)this.triggerEvent("finishGuidance");else{var a=this.data.poiId,d=this.data.shopuuid;Promise.all([e.default.getAudioTour(a,d),e.default.getGuidances(a,d)]).then((function(e){var d=e[0]||{},o=e[1]||{},u=i.data.hasAudioDeal;d.audioTotal&&(u=!0,t.default.MVwithLBS({poi_id:a})),d&&0===Number(d.mtPrice)&&d.jumperInfo&&(d.jumperInfo.label="免费收听"),i.data.dealId=d.dealId,i.data.guideType=d.guideType;var n=o||{},s=n.listUrl,r=void 0===s?"":s,p=n.projectList,l=void 0===p?[]:p;i.setData({hasAudioDeal:u,audioTour:d,listUrl:r,projectList:l}),i.triggerEvent("finishGuidance")}))}},jumpToList:function(e){var t=e.currentTarget.dataset.url;t&&(t="/pages/webview/index?url="+encodeURIComponent(t),i.default.navigateTo(t))},gotoProject:function(e){var a=e.currentTarget.dataset||{},d=a.project,o=a.index;d&&1===d.projectType&&d.id?i.default.navigateTo("/mpvue-pages/pages/poi/poi?poiId="+d.id+"&shopuuid="+d.shopuuid):d&&d.uri&&i.default.navigateTo("/pages/webview/index?url="+encodeURIComponent(d.uri)),t.default.clickGuidance({page_poi_id:this.data.poiId,poi_id:d.id,page_shopuuid:this.data.shopuuid,shopuuid:d.shopuuid,index:o})},jumpToAudioList:function(){var e={poiId:this.data.poiId,shopuuid:this.data.shopuuid,dealId:this.data.dealId},a={1:"https://i.meituan.com/awp/h5/trip-scenes/audio-tour-new/list/index.html",2:"https://i.meituan.com/awp/h5/trip-scenes/audio-tour-new/map/index.html"}[this.data.guideType];a&&(t.default.clickLBS({poi_id:this.data.poiId}),a="/pages/webview/index?url="+encodeURIComponent(a+"?"+d.stringify(e)),i.default.navigateTo(a))},onLaunchtap:function(){this.triggerEvent("launchtap")}}});
},{isPage:false,isComponent:true,currentFile:'ticket/mpvue-pages/pages/poi/components/guidance/guidance.js'});require("ticket/mpvue-pages/pages/poi/components/guidance/guidance.js");