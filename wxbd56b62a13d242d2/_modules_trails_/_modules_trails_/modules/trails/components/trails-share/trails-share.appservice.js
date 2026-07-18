$gwx17_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_4 || [];
function gz$gwx17_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showShareImg']])
Z([3,'share-box'])
Z([[7],[3,'showNextStep']])
Z([[7],[3,'canvasImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_4=true;
var x=['./modules/trails/components/trails-share/trails-share.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_4_1()
var h9=_v()
_(r,h9)
if(_oz(z,0,e,s,gg)){h9.wxVkey=1
var o0=_n('view')
_rz(z,o0,'class',1,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,2,e,s,gg)){cAB.wxVkey=1
var oBB=_v()
_(cAB,oBB)
if(_oz(z,3,e,s,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
}
else{cAB.wxVkey=2
}
cAB.wxXCkey=1
_(h9,o0)
}
h9.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/components/trails-share/trails-share.wxml'] = [$gwx17_XC_4, './modules/trails/components/trails-share/trails-share.wxml'];else __wxAppCode__['modules/trails/components/trails-share/trails-share.wxml'] = $gwx17_XC_4( './modules/trails/components/trails-share/trails-share.wxml' );
	;__wxRoute = "modules/trails/components/trails-share/trails-share";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/components/trails-share/trails-share.js";define("modules/trails/components/trails-share/trails-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=o(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../TrailsModel")),n=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{showShareImg:{type:Boolean,value:!1},showNextStep:{type:Boolean,value:!1},picNum:{type:Number,value:null},canvasImg:{type:String,value:""},tripId:{type:String,value:""},vh:{type:Number,value:null},shareImgHeight:{type:Number,value:null},modifyImgSet:{type:Object,value:null},wecarId:{type:String,value:""},canvasImgShow:{type:Boolean,value:null}},methods:{closeShare:function(){this.setData({showShareImg:!1})},previewImg:function(){this.triggerEvent("preview")},downloadImage:function(){var o=this;return t(e.default.mark((function t(){var r,i,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getSetting();case 2:if(!(r=e.sent).authSetting["scope.writePhotosAlbum"]){e.next=7;break}o.saveImage(),e.next=14;break;case 7:if(!1!==r.authSetting["scope.writePhotosAlbum"]){e.next=11;break}o.getSettingModal(),e.next=14;break;case 11:return e.next=13,n.default.getAuthorize();case 13:o.saveImage();case 14:i=o.data.modifyImgSet,s=Object.keys(i).length>0?"true":"false",a.default.reportEvt({wecarId:o.data.wecarId,evtType:"E022",identify:s});case 17:case"end":return e.stop()}}),t)})))()},getSettingModal:function(){try{n.default.getSettingModal(),this.openSave()}catch(e){n.default.showToastFail()}},saveImage:function(){wx.saveImageToPhotosAlbum({filePath:this.data.canvasImg,success:function(){wx.showToast({title:"保存成功",icon:"success"})},fail:function(){wx.showToast({title:"保存失败",icon:"none"})}})},goChooseImg:function(){this.setData({canvasImgShow:!1}),this.triggerEvent("goChooseImg"),wx.navigateTo({url:"/modules/trails/pages/photolib/photolib?id=".concat(this.data.tripId,"&mode=modify&type=detail&modifyImgSet=").concat(JSON.stringify(this.data.modifyImgSet))})},nextStep:function(){if(""!==this.data.canvasImg){this.setData({showNextStep:!1});var e,t=this.data.modifyImgSet;e=Object.keys(t).length>0?"true":"false",a.default.reportEvt({wecarId:this.wecarId,evtType:"E021",identify:e})}},openSave:function(a,o){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.openSetting();case 2:return e.next=4,r.downloadImage(a,o);case 4:case"end":return e.stop()}}),t)})))()},imageLoad:function(){this.setData({canvasImgShow:!0})}}});
},{isPage:false,isComponent:true,currentFile:'modules/trails/components/trails-share/trails-share.js'});require("modules/trails/components/trails-share/trails-share.js");