$gwx_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_33 || [];
function gz$gwx_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2a2a52'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'流星雨观测指南'])
Z([3,'location bg-darkblue image-radius flex justify-between align-center padding-tb-sm'])
Z([3,'left'])
Z([[7],[3,'showcn']])
Z([3,'mychart-line'])
Z([[7],[3,'ec']])
Z([3,'mychart'])
Z([3,'bg-subblue text-white-50 text-sm-26'])
Z([3,'width:750rpx;height:auto'])
Z([[7],[3,'SQM']])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'dateInfo']])
Z(z[20])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'ohr']],[1,0]])
Z([[8],'imgLoadList',[[7],[3,'imgLoadList']]])
Z([3,'img-loader'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_33=true;
var x=['./pages/toolbox/ohr.wxml','../../utils/img-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_33_1()
var lGL=e_[x[0]].i
var aHL=_n('view')
_rz(z,aHL,'class',0,e,s,gg)
var tIL=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(aHL,tIL)
var eJL=_mz(z,'view',['class',11,'slot',1],[],e,s,gg)
var bKL=_v()
_(eJL,bKL)
if(_oz(z,13,e,s,gg)){bKL.wxVkey=1
}
bKL.wxXCkey=1
_(aHL,eJL)
var oLL=_mz(z,'ec-canvas',['canvasId',14,'ec',1,'id',2],[],e,s,gg)
_(aHL,oLL)
var xML=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,19,e,s,gg)){oNL.wxVkey=1
}
var fOL=_v()
_(xML,fOL)
var cPL=function(oRL,hQL,cSL,gg){
var lUL=_v()
_(cSL,lUL)
if(_oz(z,24,oRL,hQL,gg)){lUL.wxVkey=1
}
lUL.wxXCkey=1
return cSL
}
fOL.wxXCkey=2
_2z(z,22,cPL,e,s,gg,fOL,'item','idx','idx')
oNL.wxXCkey=1
_(aHL,xML)
_(r,aHL)
_ai(lGL,x[1],e_,x[0],5,2)
var aVL=_v()
_(r,aVL)
var tWL=_oz(z,26,e,s,gg)
var eXL=_gd(x[0],tWL,e_,d_)
if(eXL){
var bYL=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
aVL.wxXCkey=3
eXL(bYL,bYL,aVL,gg)
gg.f=cur_globalf
}
else _w(tWL,x[0],6,14)
lGL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/ohr.wxml'] = [$gwx_XC_33, './pages/toolbox/ohr.wxml'];else __wxAppCode__['pages/toolbox/ohr.wxml'] = $gwx_XC_33( './pages/toolbox/ohr.wxml' );
	;__wxRoute = "pages/toolbox/ohr";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/ohr.js";define("pages/toolbox/ohr.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../@babel/runtime/helpers/interopRequireWildcard").default,a=require("../../@babel/runtime/helpers/defineProperty"),o=e(require("../../30FB9687E2B8798C569DFE80B3BB92E0.js")),l=getApp(),i=require("../../utils/img-loader.js"),n=require("../../E4124953E2B8798C82742154E45C92E0.js"),s=require("../../A3CBCAE1E2B8798CC5ADA2E6776C92E0.js"),r=[];Page({data:{showcn:0,loadtime:"",locationname:"",showername:"英仙座",ZHR:100,refDate:new Date("2024/08/11 18:00:00").getTime(),ec:{lazyLoad:!0}},init_echarts:function(){var t=this;this.echartsComponnet.init((function(e,a,l,i){console.log(e,a,l);var n=o.init(e,null,{width:a,height:l,devicePixelRatio:i});return e.setChart(n),t.setOption(n),n}))},setOption:function(t){t.clear(),t.setOption(this.getOption())},getOption:function(){var t,e=this.data.refDate,i=[],n=[],r=[s.getTimes(new Date(e-108e6),l.globalData.latitude,l.globalData.longitude),s.getTimes(new Date(e-216e5),l.globalData.latitude,l.globalData.longitude),s.getTimes(new Date(e+648e5),l.globalData.latitude,l.globalData.longitude),s.getTimes(new Date(e+1512e5),l.globalData.latitude,l.globalData.longitude)],g=[r[0].nightEnd,r[1].nightEnd,r[2].nightEnd,r[3].nightEnd],c=[r[0].night,r[1].night,r[2].night,r[3].night];return this.data.dateInfo.forEach((function(t){var e=t.time,a=t.ohr,o=t.alt;i.push([e,a]),n.push([e,o])})),t={title:{text:this.data.showername+"流星雨观测预测",left:"center",subtext:this.data.locationname+" Made by 天文通",textStyle:{color:"#8888ae"}},toolbox:{feature:{restore:{}},top:15,right:15},tooltip:{trigger:"axis",axisPointer:{type:"cross",animation:!1,label:{backgroundColor:"#505765"}}},renderAsImage:!0,color:["#44B2FB"],legend:{data:["可见流星数量","辐射点高度角"],bottom:0,selectedMode:!0,selected:{"可见流星数量":!0,"辐射点高度角":!0},formatter:function(t){return"辐射点高度角"===t&&(t+="（点击简化）"),t},textStyle:{color:"#8888ae"}},grid:{left:"0%",right:"0%",top:"5%",bottom:"0%",containLabel:!0},dataZoom:[{show:!0,realtime:!0,start:0,end:100},{type:"inside",realtime:!0,start:0,end:100}],xAxis:{type:"time",axisLabel:{color:"#aaa"},axisPointer:{value:"2022-12-13",snap:!0,lineStyle:{color:"#004E52",opacity:.5,width:1},label:{show:!0,formatter:function(t){return o.format.formatTime("MM-dd hh:mm",t.value)},backgroundColor:"#004E52"},handle:{show:!1,color:"#004E52"}},splitLine:{show:!0,lineStyle:{type:"dotted",color:"#8888ae",opacity:.5}}},yAxis:[{name:"数量(颗)",type:"value",scale:!0,nameLocation:"end",nameTextStyle:{color:"#8888ae",align:"left"},inverse:!1,axisTick:{inside:!0},splitLine:{show:!0,lineStyle:{type:"dotted",color:"#8888ae",opacity:.5}},axisLine:{lineStyle:{color:"#aaa",type:"dotted"}},axisLabel:{inside:!0,formatter:"{value}\n",color:"#aaa"},z:10},{name:"高度(°)",scale:!0,type:"value",splitLine:{show:!1},nameTextStyle:{color:"#8888ae",align:"right"},axisTick:{inside:!0},axisLine:{lineStyle:{color:"#aaa",type:"dotted"}},axisLabel:{inside:!0,formatter:"{value}\n",color:"#aaa"},z:11}]},a(t,"grid",{top:80,left:15,right:15}),a(t,"dataZoom",[{type:"slider",throttle:50,borderColor:"#1e1e36",bottom:"10%",start:0,end:100}]),a(t,"series",[{name:"可见流星数量",type:"line",smooth:!0,symbol:"circle",symbolSize:0,sampling:"average",itemStyle:{color:"#8ec6ad"},data:i},{name:"辐射点高度角",type:"line",smooth:!0,yAxisIndex:1,symbol:"circle",symbolSize:0,sampling:"average",z:12,lineStyle:{opacity:.5},itemStyle:{color:"#d68262"},data:n,markArea:{label:{color:"#aaa"},itemStyle:{opacity:.5},data:[[{name:"",xAxis:g[0],itemStyle:{}},{xAxis:c[0],itemStyle:{}}],[{name:"白天\n(天文晨昏)",xAxis:g[1],itemStyle:{}},{xAxis:c[1],itemStyle:{}}],[{name:"白天\n(天文晨昏)",xAxis:g[2],itemStyle:{}},{xAxis:c[2],itemStyle:{}}],[{name:"",xAxis:g[3],itemStyle:{}},{xAxis:c[3],itemStyle:{}}],[{name:"月光",xAxis:this.data.moontime.moonstart[0],label:{position:"insideTop"},itemStyle:{color:"rgba(150,151,153, 0.5)"}},{xAxis:this.data.moontime.moonend[0],itemStyle:{color:"rgba(150,151,153, 0.5)"}}],[{name:"月光",xAxis:this.data.moontime.moonstart[1],label:{position:"insideTop"},itemStyle:{color:"rgba(150,151,153, 0.5)"}},{xAxis:this.data.moontime.moonend[1],itemStyle:{color:"rgba(150,151,153, 0.5)"}}],[{name:"月光",xAxis:this.data.moontime.moonstart[2],label:{position:"insideTop"},itemStyle:{color:"rgba(150,151,153, 0.5)"}},{xAxis:this.data.moontime.moonend[2],itemStyle:{color:"rgba(150,151,153, 0.5)"}}]]}}]),t},save:function(){this.selectComponent("#mychart").canvasToTempFilePath({success:function(t){console.log("tempFilePath:",t.tempFilePath),wx.saveImageToPhotosAlbum({filePath:t.tempFilePath||"",success:function(t){console.log("success",t),wx.showToast({title:"保存成功",icon:"success",duration:2e3})},fail:function(t){console.log("fail",t),wx.showToast({title:"保存失败",icon:"none",duration:2e3})}})},fail:function(t){wx.showToast({title:"生成图片失败",icon:"none",duration:2e3}),console.log(t)}})},getLocationByLonglat:function(e,a){var o=this;o.setData({locationname:"",city:""}),t.reverseGeocoder({location:{latitude:e,longitude:a},success:function(t){console.log(t),getApp().globalData.locationname=t.result.formatted_addresses?t.result.formatted_addresses.recommend:t.result.address,getApp().globalData.city=t.result.address_component.city,o.setData({locationname:l.globalData.locationname,city:l.globalData.city}),o.history_storage()},complete:function(){o.http_lpm()}})},history_storage:function(){var t={city:l.globalData.city,locationname:l.globalData.locationname,latitude:l.globalData.latitude,longitude:l.globalData.longitude};if(wx.getStorageSync("history").length>0&&wx.getStorageSync("history").length<5){var e=wx.getStorageSync("history").findIndex((function(e){return e.locationname==t.locationname}));e<0?(r=wx.getStorageSync("history").concat(t),wx.setStorageSync("history",r)):((r=wx.getStorageSync("history")).splice(e,1),r=r.concat(t),wx.setStorageSync("history",r))}else if(wx.getStorageSync("history").length>=5){var a=wx.getStorageSync("history").findIndex((function(e){return e.locationname==t.locationname}));a>-1?((r=wx.getStorageSync("history")).splice(a,1),r=r.concat(t),wx.setStorageSync("history",r)):((r=wx.getStorageSync("history")).splice(0,1),r=r.concat(t),wx.setStorageSync("history",r))}else r=r.concat(t),wx.setStorageSync("history",r)},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},openAddress:function(){wx.navigateTo({url:"/pages/user/location"})},bortleClass:function(t){return 17.8>t?{level:9,grade:"超强",limit:"4.0"}:17.8<=t&&18.38>t?{level:8,grade:"极强",limit:"4.1~4.5"}:18.38<=t&&18.94>t?{level:7,grade:"很强",limit:"4.6~5.0"}:18.94<=t&&19.5>t?{level:6,grade:"较强",limit:"5.1~5.5"}:19.5<=t&&20.49>t?{level:5,grade:"略强",limit:"5.6~6.0"}:20.49<=t&&21.69>t?{level:4,grade:"尚可",limit:"6.1~6.5"}:21.69<=t&&21.89>t?{level:3,grade:"较弱",limit:"6.6~7.0"}:21.89<=t&&21.99>t?{level:2,grade:"很弱",limit:"7.1~7.5"}:{level:1,grade:"极弱",limit:"7.6~8.0"}},bortledetailClass:function(t){return 18.38>t?{m33:"目视不可见",m31:"目视不可见",galaxy:"目视不可见",zodical:"目视不可见",ground:"明亮到可读报"}:18.38<=t&&18.94>t?{m33:"目视不可见",m31:"斜视勉强可见",galaxy:"目视不可见",zodical:"目视不可见",ground:"可辨认近处较小物体"}:18.94<=t&&19.5>t?{m33:"目视不可见",m31:"目斜视可见",galaxy:"天顶隐约可见",zodical:"目视不可见",ground:"可辨认近处较小物体"}:19.5<=t&&20.49>t?{m33:"目视不可见",m31:"目视可见",galaxy:"较难辨认",zodical:"隐约可见",ground:"可辨认远处物体"}:20.49<=t&&21.69>t?{m33:"斜视勉强可见",m31:"非常明显",galaxy:"大体结构可见",zodical:"天顶可见",ground:"可辨认远处较大物体"}:21.69<=t&&21.89>t?{m33:"斜视可见",m31:"非常明显",galaxy:"复杂结构可见",zodical:"明显可见",ground:"隐约可见远处较大物体"}:21.89<=t&&21.99>t?{m33:"目视可见",m31:"非常明显",galaxy:"结构清晰",zodical:"明亮暗黄色",ground:"隐约可见近处较大物体"}:{m33:"非常明显",m31:"非常明显",galaxy:"可投射阴影",zodical:"惊人可见",ground:"只能看到物体影子"}},http_lpm:function(){var t=this;t.setData({SQM:null,BORTLE:{},BORTLEDETAIL:{}}),wx.request({url:l.globalData.api+"/raster/wa_2015/"+l.globalData.latitude.toFixed(4)+"/"+l.globalData.longitude.toFixed(4),enableCache:!0,cacheExpireTime:300,header:{"content-type":"application/json"},data:{version:l.globalData.api.substring(l.globalData.api.length-18).replace(/\./g,"")},success:function(e){if(console.log(e.data),null!=e.data.artif){var a=Math.log10((parseFloat(e.data.artif)+.171168465)/108e6)/-.4;t.setData({SQM:parseFloat(a.toFixed(2)),BORTLE:t.bortleClass(a),BORTLEDETAIL:t.bortledetailClass(a)}),t.getcontent()}else void 0===e.data.artif&&console.log("请求光害API失败")}})},getcontent:function(){var t=Math.PI/180;this.setData(a({showcn:0,locationname:l.globalData.locationname,city:l.globalData.city,longitude:parseFloat(l.globalData.longitude.toFixed(4)),latitude:parseFloat(l.globalData.latitude.toFixed(4))},"city",l.globalData.city));var e,o=[];e={ra:48,dec:58};var i=this.data.refDate,n=this.data.SQM,r=505.85952787386526/(1+Math.pow(n/23.8717702207942,-13.903112195274))-.0955376069262536;r>100&&(r=100);var g=5828195075549.917/(1+Math.pow(n/1.92312388121957,13.3322643209474))+.153477905179044;g>1&&(g=1),console.log(n,g);var c=[s.getMoonTimes(new Date(i-216e5),l.globalData.latitude,l.globalData.longitude),s.getMoonTimes(new Date(i+648e5),l.globalData.latitude,l.globalData.longitude),s.getMoonTimes(new Date(i+1512e5),l.globalData.latitude,l.globalData.longitude),s.getMoonTimes(new Date(i+2376e5),l.globalData.latitude,l.globalData.longitude)],d=[];c.forEach((function(t){t.rise&&d.push({time:t.rise,type:"rise"}),t.set&&d.push({time:t.set,type:"set"})})),d.sort((function(t,e){return t.time-e.time}));for(var m=[],u=[],h=0,p=0;p<d.length&&h<3;p++)if("rise"===d[p].type)for(var y=p+1;y<d.length;y++){if("set"===d[y].type)if(d[y].time-d[p].time<864e5&&d[y].time>i){m.push(d[p].time),u.push(d[y].time),h++;break}}this.data.moontime={moonstart:m,moonend:u},console.log(this.data.moontime);for(var b=0;b<61;b++){var x=new Date(i+1e3*b*3600),D=s.getObjectPosition(x,l.globalData.latitude,l.globalData.longitude,e).altitude/t;if(b<28)var f=40+2.32*b;else if(b>=28&&b<61)f=105-2.083*(b-28);if(x<s.getTimes(x,l.globalData.latitude,l.globalData.longitude).nauticalDawn||x>s.getTimes(x,l.globalData.latitude,l.globalData.longitude).nauticalDusk){var w=f*Math.sin(s.getObjectPosition(x,l.globalData.latitude,l.globalData.longitude,e).altitude)*r/100,S=1;new Date(x).getHours()==new Date(s.getTimes(x,l.globalData.latitude,l.globalData.longitude).nauticalDawn).getHours()&&(S=new Date(s.getTimes(x,l.globalData.latitude,l.globalData.longitude).nauticalDawn).getMinutes()/60*.6),new Date(x).getHours()==new Date(s.getTimes(x,l.globalData.latitude,l.globalData.longitude).nauticalDusk).getHours()&&(S=new Date(s.getTimes(x,l.globalData.latitude,l.globalData.longitude).nauticalDusk).getMinutes()/60*.6),w*=S,(x>m[0]&&x<u[0]||x>m[1]&&x<u[1]||x>m[2]&&x<u[2])&&(w*=g)}else w=0;w<=0&&(w=0),o.push({time:x,timeStr:x.Format("MM-dd hh:mm"),dateStr:x.Format("MM-dd"),alt:Math.round(D).toFixed(0),ohr:Math.round(w).toFixed(0)})}this.setData({showcn:1,dateInfo:o}),this.echartsComponnet=this.selectComponent("#mychart"),this.init_echarts()},onLoad:function(e){this.imgLoader=new i(this);var a=this;t=new n({key:"6DCBZ-AYZC3-ATE3O-YPOB5-MZ7LQ-QIBJ2"}),null==e.lon?""==l.globalData.locationname?l.hasLoad().then((function(t){console.log("从首页获取了全局定位",l.globalData.latitude,l.globalData.longitude),a.getLocationByLonglat(l.globalData.latitude,l.globalData.longitude)})):a.http_lpm():(getApp().globalData.latitude=parseFloat(e.lat),getApp().globalData.longitude=parseFloat(e.lon),getApp().globalData.locationname=decodeURIComponent(e.name),a.http_lpm())},onReady:function(){},onShow:function(){l.globalData.locationname!=this.data.locationname&&null!=l.globalData.locationname&&(console.log("不一样",l.globalData.locationname),console.log(this.data.locationname),this.http_lpm())},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:this.data.showername+"流星雨，你那能看到几颗流星？丨天文通预报",desc:"天文通权威预报"+this.data.showername+"流星雨",path:"/pages/toolbox/ohr"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/ohr.js'});require("pages/toolbox/ohr.js");