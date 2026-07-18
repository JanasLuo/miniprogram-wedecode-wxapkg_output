$gwx_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_19 || [];
function gz$gwx_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'scheduleShow']],[1,'Y']])
Z([[2,'!='],[[7],[3,'project']],[1,'']])
Z([3,'getSysInfo'])
Z([3,'achievement'])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'<'],[[6],[[7],[3,'item']],[3,'itemRank']],[1,4]])
Z([[7],[3,'canvasType']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_19=true;
var x=['./pages/achievement/achievement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_19_1()
var oJF=_v()
_(r,oJF)
if(_oz(z,0,e,s,gg)){oJF.wxVkey=1
}
var cKF=_v()
_(r,cKF)
if(_oz(z,1,e,s,gg)){cKF.wxVkey=1
}
var lMF=_mz(z,'view',['bindlongtap',2,'id',1],[],e,s,gg)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,4,e,s,gg)){aNF.wxVkey=1
}
else{aNF.wxVkey=2
var tOF=_v()
_(aNF,tOF)
var ePF=function(oRF,bQF,xSF,gg){
var fUF=_v()
_(xSF,fUF)
if(_oz(z,7,oRF,bQF,gg)){fUF.wxVkey=1
}
fUF.wxXCkey=1
return xSF
}
tOF.wxXCkey=2
_2z(z,5,ePF,e,s,gg,tOF,'item','index','index')
}
aNF.wxXCkey=1
_(r,lMF)
var oLF=_v()
_(r,oLF)
if(_oz(z,8,e,s,gg)){oLF.wxVkey=1
}
oJF.wxXCkey=1
cKF.wxXCkey=1
oLF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/achievement/achievement.wxml'] = [$gwx_XC_19, './pages/achievement/achievement.wxml'];else __wxAppCode__['pages/achievement/achievement.wxml'] = $gwx_XC_19( './pages/achievement/achievement.wxml' );
	;__wxRoute = "pages/achievement/achievement";__wxRouteBegin = true;__wxAppCurrentFile__="pages/achievement/achievement.js";define("pages/achievement/achievement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../utils/util");Page({data:{bitTextPix:1.5,isLarText:!1,isEN:!1,id:0,index:0,tournamentId:0,hide:"block",hide1:"none",matchTitle:"",project:[],list:[],code:"",_width:0,_heigth:0,swiperHeight:0,canvasType:!1,loadImagePath:"",localImageUrl:"http://tournament.oss-cn-beijing.aliyuncs.com/upload/20200805/255d91a345e838a2f2cabb740c1ef572.jpg",codeUrl:"https://tournament.oss-cn-beijing.aliyuncs.com/upload/20200805/01817ec32547db82de530b3865173b2f.jpg",localCodeUrl:"",loadType:!1},englishSwich:function(){var t={tournamentHome:this.data.isEN?"Home":"赛事首页",liveSchedule:this.data.isEN?"Order of Play":"动态秩序表",brackets:this.data.isEN?"Draws":"签表",scoreboard:this.data.isEN?"Results":"成绩公告",noData:this.data.isEN?"No data available":"暂无数据",score:this.data.isEN?" Ranking":"成绩",outsidein:this.data.isEN?"OUTSIDEIN":"鏖賽贏网球记",c:this.data.isEN?"1st":"冠军",ru:this.data.isEN?"2nd":"亚军",rd:this.data.isEN?"3rd":"季军"};this.setData({enData:t})},tap:function(t){if(this.data.id===t.target.dataset.id)return!1;this.setData({id:t.target.dataset.id,index:t.target.dataset.index}),this.getList(t.target.dataset.id)},onLoad:function(t){console.log(t);var e=t.isHis,a=t.itemId,i=getCurrentPages(),s=(t=i[i.length-1].options,this);s.setData({tournamentId:t.id,isHis:e,id:a}),console.log("itemId=",a),s.getList(a||""),wx.getSystemInfo({success:function(t){s.setData({screenWidth:t.screenWidth})}});var n=wx.getStorageSync("isLarText"),o=wx.getStorageSync("isEN");this.setData({isLarText:n,isEN:o}),this.englishSwich(),wx.setNavigationBarTitle({title:s.data.enData.scoreboard})},getList:function(a){var i=this;e.requestGet(t.globalData.url+"xqwl-competition/api/itemInfo/resultsBulletin",{tournamentId:i.data.tournamentId,itemId:a,isHis:i.data.isHis},(function(t){var s=0;if(""==a)i.setData({id:t.data.data.itemInfoList[0].id});else for(var n=0;n<t.data.data.itemInfoList.length;n++)if(a==t.data.data.itemInfoList[n].id){s=n;break}var o=t.data.data.teamInfoDTO;if(o)for(n=0;n<o.length;n++)o[n].name=o[n].name.replace("+","\n"),o[n].unit.endsWith("/")&&(o[n].unit=o[n].unit.substring(0,o[n].unit.length-1)),o[n].unit&&(o[n].unit=o[n].unit.replace("/","\n"));i.setData({project:t.data.data.itemInfoList,index:s,list:o,matchTitle:e.replaceSpecialChar(t.data.data.tournamentName),scheduleShow:t.data.data.scheduleShow})}))},gotoPage:function(t){var e=t.currentTarget.dataset.page,a="",i=this.data.isHis,s=this.data.tournamentId;"home"==e?getCurrentPages().length>1?wx.navigateBack():a=("Y"==i?"/pages/notice/notice?isHis=Y&id=":"/pages/notice/notice?id=")+s:"schedule"==e?a=("Y"==i?"/pages/schedule/schedule?isHis=Y&id=":"/pages/schedule/schedule?id=")+s:"draw"==e&&(a=("Y"==i?"/pages/draw/draw?isHis=Y&id=":"/pages/draw/draw?id=")+s);console.log("url="+a),wx.redirectTo({url:a})},getSysInfo:function(){var t=this,e=this.data.codeUrl,a=0;wx.createSelectorQuery().selectAll("#achievement").boundingClientRect((function(i){a=i[0].height,wx.getSystemInfo({success:function(e){t.setData({_width:415}),t.data._height/2>a?t.setData({_height:e.windowHeight/2+250,canvasH:e.windowHeight/2+250}):t.setData({_height:a+250,canvasH:a+250})}}),t.setData({canvasType:!0,canvasW:t.data._width}),t.getImginfo(e)})).exec()},getImginfo:function(t){var e=this;wx.downloadFile({url:t,success:function(t){e.setData({localCodeUrl:t.tempFilePath,loadType:!0}),e.createNewImg()}})},createNewImg:function(){var t=this.data.canvasW,e=this.data.canvasH,a=t-60+30-100-50-10,i=(this.data.swiperHeight,this),s=wx.createCanvasContext("mycanvas");s.setFillStyle("#ea8041"),s.fillRect(0,0,t,e),s.drawImage(this.data.localImageUrl,0,0,t,0),s.setFontSize(16),s.setFillStyle("#333");var n=i.data.project[i.data.index].name+"成绩";s.fillText(n,10,40,a);var o=30;this.data.list.forEach((function(t){s.lineTo(15,o),s.setFontSize(12),s.strokeStyle="#ebebeb",s.strokeRect(15,50,30,o),s.strokeStyle="#ebebeb",s.strokeRect(45,50,100,o),s.strokeStyle="#ebebeb",s.strokeRect(145,50,110,o),s.strokeStyle="#ebebeb",s.strokeRect(255,50,70,o),o+=30,t.name.length>8?(s.setFontSize(10),s.fillText(t.name.substring(0,8),55,o+2,a),s.fillText(t.name.substring(8,t.name.length),55,o+15,a)):s.fillText(t.name,55,o+10,a),1===t.itemRank&&s.fillText("冠军",270,o+10,a),2===t.itemRank&&s.fillText("亚军",270,o+10,a),3===t.itemRank&&s.fillText("季军",270,o+10,a),null!=t.unit&&t.unit.length>9?(s.setFontSize(10),s.fillText(t.unit.substring(0,9),158,o+2,a),s.fillText(t.unit.substring(9,t.unit.length),158,o+15,a)):null!=t.unit&&t.unit.length>5&&t.unit.length<=9?(s.setFontSize(10),s.fillText(t.unit,158,o+10,a)):null==t.unit?s.fillText("",158,o+10,a):s.fillText(t.unit,158,o+10,a),s.fillText(t.itemRank,27,o+10,a)})),s.setFontSize(14),s.setFillStyle("#fff");var l=s.measureText("网球生活全要素平台 等你来").width;l=t/2-l/2-20,s.fillText("网球生活全要素平台 等你来",l,e-230,a),s.drawImage(this.data.localCodeUrl,t/2-70,e-220,100,100),s.setFontSize(14),s.setFillStyle("#fff");var d=s.measureText("长按图片识别小程序").width;d=t/2-d/2-20,s.fillText("长按图片识别小程序",d,e-100,a),s.draw(),setTimeout((function(){wx.canvasToTempFilePath({canvasId:"mycanvas",success:function(t){var e=t.tempFilePath;i.setData({loadImagePath:e})},fail:function(t){}})}),500)},closePos:function(){this.setData({canvasType:!1})},saveImg:function(){var t=this;wx.getImageInfo({src:this.data.loadImagePath,success:function(e){wx.saveImageToPhotosAlbum({filePath:e.path,success:function(e){wx.showToast({title:"已保存到相册",icon:"success",duration:3e3}),t.setData({canvasType:!1})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==err.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==err.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]}})}})}})},onShareAppMessage:function(t){var a=e.replaceSpecialChar(this.data.matchTitle)+"成绩公告",i="/pages/achievement/achievement?id="+this.data.tournamentId+"&isHis="+this.data.isHis+"&itemId="+this.data.id;return console.log(t),t.from,{title:a,path:i}},onShareTimeline:function(){return{title:e.replaceSpecialChar(this.data.matchTitle)+"成绩公告",query:"id="+this.data.tournamentId+"&isHis="+this.data.isHis+"&itemId="+this.data.id}}});
},{isPage:true,isComponent:true,currentFile:'pages/achievement/achievement.js'});require("pages/achievement/achievement.js");