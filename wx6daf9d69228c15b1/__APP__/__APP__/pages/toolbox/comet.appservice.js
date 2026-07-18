$gwx_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_23 || [];
function gz$gwx_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2B2B47'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'彗星预测'])
Z([3,'mychart-line'])
Z([[7],[3,'ec']])
Z([3,'mychart'])
Z([[2,'&&'],[[2,'!='],[[7],[3,'count']],[1,0]],[[2,'!='],[[7],[3,'count']],[[2,'-'],[1,1]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_23=true;
var x=['./pages/toolbox/comet.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_23_1()
var eLJ=_n('view')
_rz(z,eLJ,'class',0,e,s,gg)
var oNJ=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(eLJ,oNJ)
var xOJ=_mz(z,'ec-canvas',['canvasId',11,'ec',1,'id',2],[],e,s,gg)
_(eLJ,xOJ)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,14,e,s,gg)){bMJ.wxVkey=1
}
bMJ.wxXCkey=1
_(r,eLJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/comet.wxml'] = [$gwx_XC_23, './pages/toolbox/comet.wxml'];else __wxAppCode__['pages/toolbox/comet.wxml'] = $gwx_XC_23( './pages/toolbox/comet.wxml' );
	;__wxRoute = "pages/toolbox/comet";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/comet.js";define("pages/toolbox/comet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../@babel/runtime/helpers/defineProperty"),a=e(require("../../30FB9687E2B8798C569DFE80B3BB92E0.js")),o=require("../../BC016DB7E2B8798CDA6705B0B52C92E0.js"),i=require("../../40299F71E2B8798C264FF776ED0E92E0.js"),n=require("../../6CE6C273E2B8798C0A80AA74EB9F92E0.js");Page({data:{ec:{lazyLoad:!0}},init_echarts:function(){var e=this;this.echartsComponnet.init((function(t,o,i,n){console.log(o,i);var l=a.init(t,null,{width:o,height:i,devicePixelRatio:n});return e.setOption(l),l}))},setOption:function(e){e.clear(),e.setOption(this.getOption())},getOption:function(){for(var e,n=this,l=i.DateToJD(n.data.peri),s=[],r=[],d=[],c=[],m=[],h=[],u=l-100;u<=l+100;u++){var p=i.JDToDate(u),y=0,g=[p.getFullYear(),p.getMonth()+1,p.getDate()].join("-"),f=o.CometAlt(l,u,n.data.els);r.push([g,n.data.els.H+5*Math.log10(f[9])+2.5*n.data.els.G*Math.log10(f[8])]);var D=180*f[11]/Math.PI;c.push([g,D]),""!=n.data.H&&s.push([g,n.data.H+5*Math.log10(o.CometAlt(l,u,n.data.els)[9])+n.data.G*Math.log10(o.CometAlt(l,u,n.data.els)[8])]),n.data.count>0&&n.data.data.forEach((function(e){var t=new Date(e.date[0],parseInt(e.date[1])-1,e.date[2]),a=[t.getFullYear(),t.getMonth()+1,t.getDate()].join("-");n.data.count<700?a==g&&d.push([g,parseFloat(e.mag)]):a==g&&y<1?(y+=1,d.push([g,parseFloat(e.mag)])):y=0}))}return c.forEach((function(e,t,a){e[1]<20&&((0===t||a[t-1][1]>=20)&&m.push(e[0]),(t===a.length-1||a[t+1][1]>=20)&&h.push(e[0]))})),0===m.length&&(m.push("2999-01-01"),h.push("2999-01-01")),console.log(m,h),e={title:{text:"彗星 "+n.data.els.Designation_and_name,left:"center",subtext:new Date(n.data.update).Format("yyyy-MM-dd hh:mm:ss")+" Made by 天文通",textStyle:{color:"#8888ae"}},toolbox:{feature:{restore:{}},top:15,right:15},tooltip:{trigger:"axis",axisPointer:{type:"cross",animation:!1,label:{backgroundColor:"#505765"}},formatter:function(e){for(var t,a=e[0].name+"\n",o=e.length,i=0;i<o;i++)t=e[i].value[1].toFixed(2).replace(/\d(?=(\d{3})+\.)/g,"$&,"),a+=e[i].seriesName+"："+t+"\n";return a}},renderAsImage:!0,color:["#44B2FB"],legend:{data:["观测拟合","参数计算","距角(°)","观测上报"],bottom:0,textStyle:{color:"#8888ae"}},grid:{left:"0%",right:"0%",top:"5%",bottom:"0%",containLabel:!0},dataZoom:[{show:!0,realtime:!0,start:0,end:100},{type:"inside",realtime:!0,start:0,end:100}],xAxis:{type:"time",axisLabel:{color:"#aaa"},axisPointer:{value:new Date(n.data.peri).Format("yyyy-MM-dd"),snap:!0,lineStyle:{color:"#004E52",opacity:.5,width:1},label:{show:!0,formatter:function(e){return a.format.formatTime("yyyy-MM-dd",e.value)},backgroundColor:"#004E52"},handle:{show:!1,color:"#004E52"}},splitLine:{show:!0,lineStyle:{type:"dotted",color:"#8888ae",opacity:.5}}},yAxis:[{name:"亮度(等)",type:"value",nameLocation:"start",nameTextStyle:{color:"#8888ae",align:"left"},inverse:!0,axisTick:{inside:!0},splitLine:{show:!0,lineStyle:{type:"dotted",color:"#8888ae",opacity:.5}},axisLine:{lineStyle:{color:"#aaa",type:"dotted"}},axisLabel:{inside:!0,formatter:"{value}\n",color:"#aaa"},z:10},{name:"距角(°)",type:"value",splitLine:{show:!1},nameTextStyle:{color:"#8888ae",align:"right"},axisTick:{inside:!0},axisLine:{lineStyle:{color:"#aaa",type:"dotted"}},axisLabel:{inside:!0,formatter:"{value}\n",color:"#aaa"},z:11}]},t(e,"grid",{top:80,left:15,right:15}),t(e,"dataZoom",[{type:"inside",throttle:50}]),t(e,"series",[{name:"观测拟合",type:"line",smooth:!1,symbol:"circle",symbolSize:0,z:12,sampling:"average",itemStyle:{color:"#8ec6ad"},data:s},{name:"参数计算",type:"line",smooth:!1,z:14,symbol:"circle",symbolSize:0,sampling:"average",itemStyle:{color:"#d68262",opacity:.5},markLine:{silent:!0,symbol:["circle","none"],label:{show:!0,position:"insideStartBottom",formatter:"裸眼可见"},data:[{name:"裸眼可见",yAxis:6}]},data:r},{name:"观测上报",type:"scatter",symbol:"circle",symbolSize:2,z:15,itemStyle:{color:"#44b2fb"},data:d},{z:13,name:"距角(°)",type:"line",symbol:"circle",symbolSize:1,yAxisIndex:1,data:c,itemStyle:{color:"#2f4554",opacity:.5},markLine:{silent:!0,symbol:["circle","none"],label:{show:!0,position:"insideStartTop",formatter:"今天"},data:[{name:"今天",xAxis:(new Date).Format("yyyy-MM-dd")}]},markArea:{label:{color:"#aaa"},data:m.map((function(e,t){return[{name:"离太阳太近\n(距角<20°)",xAxis:e,itemStyle:{}},{xAxis:h[t],itemStyle:{}}]}))}}]),e},save:function(){this.selectComponent("#mychart").canvasToTempFilePath({success:function(e){console.log("tempFilePath:",e.tempFilePath),wx.saveImageToPhotosAlbum({filePath:e.tempFilePath||"",success:function(e){console.log("success",e),wx.showToast({title:"保存成功",icon:"success",duration:2e3})},fail:function(e){console.log("fail",e),wx.showToast({title:"保存失败",icon:"none",duration:2e3})}})},fail:function(e){wx.showToast({title:"生成图片失败",icon:"none",duration:2e3}),console.log(e)}})},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.navigateTo({url:"/pages/toolbox/comets"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},cacl:function(){this.echartsComponnet=this.selectComponent("#mychart"),this.init_echarts();var e=[],t=[],a=[],l=i.DateToJD(this.data.peri),s=(new Date).getTime(),r=(new Date).getTime(),d=new Date((new Date).Format("yyyy/MM/dd")+" 00:00:00").getTime(),c=o.CometAlt(l,i.DateToJD(new Date(s+3e5)),this.data.els),m=o.CometAlt(l,i.DateToJD(new Date(s)),this.data.els),h=[n.degToDMS(12*(c[3]-m[3])),n.degToDMS(12*(c[4]-m[4]))];this.setData({RAMoveByhour:1==h[0][0]?"-"+h[0][1]+"°"+h[0][2]+"'"+h[0][3].toFixed(2)+'"':h[0][1]+"°"+h[0][2]+"'"+h[0][3].toFixed(2)+'"',DECMoveByhour:1==h[1][0]?"-"+h[1][1]+"°"+h[1][2]+"'"+h[1][3].toFixed(2)+'"':h[1][1]+"°"+h[1][2]+"'"+h[1][3].toFixed(2)+'"'}),console.log(h);for(var u=0;u<30;u++)0==u?(s=r,t[u]="现在"):(s=d,t[u]=new Date(s+24*u*3600*1e3).Format("yyyy-MM-dd")),e[u]=o.CometAlt(l,i.DateToJD(new Date(s+24*u*3600*1e3)),this.data.els),e[u][3]=n.degToDMS(e[u][3]/15),e[u][4]=n.degToDMS(e[u][4]),e[u][8]=e[u][8].toFixed(2),e[u][9]=e[u][9].toFixed(2),e[u][11]=(180*e[u][11]/Math.PI).toFixed(2),""!=this.data.H?a[u]=(this.data.H+5*Math.log10(o.CometAlt(l,i.DateToJD(new Date(s+24*u*3600*1e3)),this.data.els)[9])+this.data.G*Math.log10(o.CometAlt(l,i.DateToJD(new Date(s+24*u*3600*1e3)),this.data.els)[8])).toFixed(1):a[u]=(this.data.els.H+5*Math.log10(o.CometAlt(l,i.DateToJD(new Date(s+24*u*3600*1e3)),this.data.els)[9])+2.5*this.data.els.G*Math.log10(o.CometAlt(l,i.DateToJD(new Date(s+24*u*3600*1e3)),this.data.els)[8])).toFixed(1);this.setData({ephem_date:t,ephem:e,ephem_mag:a}),console.log(o.CometAlt(l,i.DateToJD(new Date),this.data.els))},onLoad:function(e){var t=this,a=this;wx.cloud.database({env:"twt01-e8d668"}).collection("top_comets").doc(decodeURIComponent(e.name)).field({G:!0,H:!0,_id:!0,els:!0,update:!0,mag:!0,count:!0,peri:!0,data:!0}).get().then((function(e){console.log(e.data),a.setData({G:e.data.G,H:e.data.H,els:e.data.els,update:e.data.update,count:e.data.count,peri:e.data.peri,mag:e.data.mag,data:e.data.data.slice(0,700),peri_date:new Date(e.data.peri).Format("yyyy-MM-dd hh:mm:ss")}),t.cacl()}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"彗星"+this.data.els.Designation_and_name+"预测丨天文通",desc:"了解彗星的运动与亮度变化",path:"/pages/toolbox/comet?name="+encodeURIComponent(this.data.els.Designation_and_name)}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/comet.js'});require("pages/toolbox/comet.js");