$gwx0_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_28 || [];
function gz$gwx0_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'calendar-container'])
Z([[2,'!'],[[7],[3,'showCalendar']]])
Z([[7],[3,'miniCalendarList']])
Z([[7],[3,'index']])
Z([3,'clickMiniDay'])
Z([3,'calendar-mini-date'])
Z([[6],[[7],[3,'item']],[3,'date']])
Z([[6],[[7],[3,'item']],[3,'enable']])
Z([a,[3,'date_'],z[3]])
Z(z[3])
Z([[7],[3,'isFavorPage']])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'selectedMiniIndex']]])
Z([[6],[[7],[3,'item']],[3,'label']])
Z([[7],[3,'showCalendar']])
Z([3,'calendar'])
Z([[7],[3,'optionalMonthArrayTabs']])
Z([3,'changeMonth'])
Z([3,'tab-item'])
Z(z[3])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'monthIndex']]])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([3,'date'])
Z([[7],[3,'monthData']])
Z(z[3])
Z([3,'clickDay'])
Z([3,'month-day-item-container'])
Z([[7],[3,'date']])
Z([[2,'&&'],[[7],[3,'date']],[[6],[[7],[3,'date']],[3,'label']]])
Z([[6],[[6],[[7],[3,'date']],[3,'label']],[3,'fixed']])
Z([[6],[[6],[[7],[3,'date']],[3,'label']],[3,'fixedStatus']])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'date']],[[2,'==='],[[6],[[7],[3,'date']],[3,'date']],[[7],[3,'choosedDate']]]],[1,'normal'],[1,'normal']])
Z([[6],[[6],[[7],[3,'date']],[3,'label']],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_28=true;
var x=['./subPackages/old-sku/sku-module/sku-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_28_1()
var oBG=_n('view')
_rz(z,oBG,'class',0,e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,1,e,s,gg)){cCG.wxVkey=1
var lEG=_v()
_(cCG,lEG)
var aFG=function(eHG,tGG,bIG,gg){
var xKG=_mz(z,'mini-date-item',['catch_click',4,'class',1,'date',2,'enable',3,'id',4,'index',5,'isFavorPage',6,'isSelected',7,'label',8],[],eHG,tGG,gg)
_(bIG,xKG)
return bIG
}
lEG.wxXCkey=4
_2z(z,2,aFG,e,s,gg,lEG,'item','index','{{index}}')
}
var oDG=_v()
_(oBG,oDG)
if(_oz(z,13,e,s,gg)){oDG.wxVkey=1
var oLG=_n('view')
_rz(z,oLG,'class',14,e,s,gg)
var fMG=_v()
_(oLG,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_mz(z,'view',['catchtap',16,'class',1,'data-index',2],[],oPG,hOG,gg)
var aTG=_mz(z,'month-tab-item',['selected',19,'text',1],[],oPG,hOG,gg)
_(lSG,aTG)
_(cQG,lSG)
return cQG
}
fMG.wxXCkey=4
_2z(z,15,cNG,e,s,gg,fMG,'item','index','')
var tUG=_v()
_(oLG,tUG)
var eVG=function(oXG,bWG,xYG,gg){
var f1G=_mz(z,'view',['catchtap',24,'class',1,'data-date',2],[],oXG,bWG,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,27,oXG,bWG,gg)){c2G.wxVkey=1
var h3G=_mz(z,'top-label',['fixed',28,'fixedStatus',1,'status',2,'text',3],[],oXG,bWG,gg)
_(c2G,h3G)
}
c2G.wxXCkey=1
c2G.wxXCkey=3
_(xYG,f1G)
return xYG
}
tUG.wxXCkey=4
_2z(z,22,eVG,e,s,gg,tUG,'date','index','{{index}}')
_(oDG,oLG)
}
cCG.wxXCkey=1
cCG.wxXCkey=3
oDG.wxXCkey=1
oDG.wxXCkey=3
_(r,oBG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/old-sku/sku-module/sku-calendar/index.wxml'] = [$gwx0_XC_28, './subPackages/old-sku/sku-module/sku-calendar/index.wxml'];else __wxAppCode__['subPackages/old-sku/sku-module/sku-calendar/index.wxml'] = $gwx0_XC_28( './subPackages/old-sku/sku-module/sku-calendar/index.wxml' );
	;__wxRoute = "subPackages/old-sku/sku-module/sku-calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/old-sku/sku-module/sku-calendar/index.js";define("subPackages/old-sku/sku-module/sku-calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../@babel/runtime/helpers/Arrayincludes");t(require("../../../../lib/regenerator.js"));var a=t(require("../../../../lib/miniprogram-computed/index")),e=t(require("../../../../lib/track/Tracker")),n=require("../utils/dateUtils");Component({behaviors:[a.default],properties:{whereUse:{type:Number,value:1},isFavorPage:{type:Boolean,value:!1},optionalDateList:{type:Array,default:function(){return[]},observer:function(t){t&&this.initOptionalDateList()}},optionalDateLabel:{type:Array,default:function(){return[{label:"",style:""}]}},initPerformIndex:{type:Number,default:-1},holidayMap:{type:Object,default:function(){}},initCheckedDate:{type:String,default:"",observer:function(t){if(t){var a=2===this.data.whereUse;this.setData({showCalendar:a,choosedDate:t}),this.caclMiniCalendar(t)}}},today:{type:String,default:""}},data:{optionalDate:[],optionalMonthArray:[],optionalMonthArrayTabs:[],optionalMonthDayMapping:{},monthData:[],monthIndex:-1,dayIndex:-1,choosedDate:"",selectedMiniIndex:0,miniCalendarList:[],showCalendar:!0},ready:function(){},methods:{changeMonth:function(t){var a=t.currentTarget.dataset.index;this.setData({monthIndex:a}),this.updateMonthData()},clickMiniDay:function(t){var a=t.detail.index;if(!this.data.miniCalendarList[a]||this.data.miniCalendarList[a].enable){var e=this.data.miniCalendarList[a].date;this.triggerDayChanged(this.data.miniCalendarList[a]),this.caclMiniCalendar(e)}},clickDay:function(t){var a=t.currentTarget.dataset.date;if(a){var n={clicktitle:a.showDay,perform_stamp:a.date},i="".concat(e.default.spmA,".project.layer_sku.ddate_clk");e.default.sendClickEvent(i,n),this.triggerDayChanged(a),this.caclMiniCalendar(a.date)}else console.warn("选择的日期不存在")},toggleCalendar:function(){this.setData({showCalendar:!this.data.showCalendar})},triggerDayChanged:function(t){if(t&&t.enable&&this.data.choosedDate!==t.date){if(t.weekdayindex!==this.data.dayIndex){var a=this.data.monthData[this.data.dayIndex];a&&this.data.monthData.splice(this.data.dayIndex,1,a)}this.data.monthData.splice(t.weekdayindex,1,t),this.setData({monthData:this.data.monthData,dayIndex:t.weekdayindex,choosedDate:t.date,showCalendar:2===this.data.whereUse}),this.triggerEvent("dayChanged",{id:t.raw.id,index:t.realIndex,date:this.data.choosedDate})}},caclMiniCalendar:function(t){if(t){var a=this.getCurrentMonthData(t),e=a.findIndex((function(a){return a&&a.date===t})),i=[];i.push(a[e]);var o=a,r=e,d=1,s=1,h=3;do{var l=o[r-d];if(r-d>-1)l?(i.unshift(l),d+=1):r=d-1;else{var u=(0,n.getLastMonth)(t);r=(o=this.getCurrentMonthData(u).filter((function(t){return t}))).length,h=4-d,d=1}}while(d<=h);h=3,o=a,r=e;do{var c=o[r+s];if(r+s<o.length)c?(i.push(c),s+=1):r=o.length+1;else{var p=(0,n.getNextMonth)(t);o=this.getCurrentMonthData(p).filter((function(t){return t})),r=-1,h=4-s,s=1}}while(s<=h);this.setData({miniCalendarList:i,selectedMiniIndex:3})}},initMonthInfo:function(){var t=(0,n.reduceDateArrByMonth)(this.data.optionalDate,this.properties.today);t&&this.setData({optionalMonthArray:t[0],optionalMonthDayMapping:t[1],optionalMonthArrayTabs:t[2]})},initMonthIndex:function(){var t=this.data.choosedDate;if(t&&0!==t.length){var a=t.substring(0,7);this.setData({monthIndex:this.data.optionalMonthArray.findIndex((function(t){return t===a})),choosedDate:t,dayIndex:this.data.monthData&&this.data.monthData.findIndex((function(a){return a&&a.date===t}))})}else this.setData({monthIndex:0})},updateMonthData:function(){var t=this.data.optionalMonthArray[this.data.monthIndex],a=this.getCurrentMonthData(t);this.setData({monthData:a})},getCurrentMonthData:function(t){var a=this;if(t){t=t.slice(0,7);var e=(0,n.getMonthData)(t);"{}"===JSON.stringify(this.data.optionalMonthDayMapping)&&this.initOptionalDateList();var i=this.data.optionalMonthDayMapping[t];return e.forEach((function(e){if(e&&a.data.holidayMap&&(e.bottomTag=a.data.holidayMap[e.date]),e&&i&&i.includes((0,n.toDouble)(e.showDay))){var o=a.data.optionalDate.findIndex((function(a){return a.split(/\s/)[0]==="".concat(t,"-").concat((0,n.toDouble)(e.showDay))})),r=a.data.optionalDateList[o];e.realIndex=o,e.enable=r.enable,e.raw=r,e.label=r.label}})),e}},initOptionalDateList:function(){this.setData({optionalDate:this.data.optionalDateList.map((function(t){return t.date}))}),this.initMonthInfo(),this.initMonthIndex(),this.updateMonthData()}}});
},{isPage:false,isComponent:true,currentFile:'subPackages/old-sku/sku-module/sku-calendar/index.js'});require("subPackages/old-sku/sku-module/sku-calendar/index.js");