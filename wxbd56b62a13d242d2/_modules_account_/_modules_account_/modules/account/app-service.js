var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['modules/account/components/bind-phone/bind-phone.json'] = {"component":true,"usingComponents":{"comp-hand-bind-phone":"../hand-bind-phone/hand-bind-phone","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"},"disableScroll":true};
		__wxAppCode__['modules/account/components/custom-captcha/custom-captcha.json'] = {"component":true,"usingComponents":{"protocol-modal":"/components/protocol-modal/index","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","captcha":"plugin://wx3acdde82f7cf0e6e/captcha"}};
		__wxAppCode__['modules/account/components/hand-bind-phone/hand-bind-phone.json'] = {"component":true,"disableScroll":true,"usingComponents":{"custom-captcha":"../custom-captcha/custom-captcha","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/acctinfo/acctinfo.json'] = {"navigationBarTitleText":"用户信息","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/acctselect/acctselect.json'] = {"navigationBarTitleText":"","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/authafterexpired/authafterexpired.json'] = {"navigationBarTitleText":"授权登录","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/bindphone/bindphone.json'] = {"navigationBarTitleText":"手机号验证","disableScroll":true,"usingComponents":{"comp-bind-phone":"../../components/bind-phone/bind-phone","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/link/link.json'] = {"navigationBarTitleText":"","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/linkcar/linkcar.json'] = {"navigationBarTitleText":"关联帐号","backgroundColor":"#fff","backgroundColorTop":"#fff","backgroundColorBottom":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/linkvacct/linkvacct.json'] = {"navigationBarTitleText":"账号绑定","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/login/login.json'] = {"navigationBarTitleText":"车辆登录","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/logincar/logincar.json'] = {"navigationBarTitleText":"登录","backgroundColor":"#fff","backgroundColorTop":"#fff","backgroundColorBottom":"#fff","usingComponents":{"custom-captcha":"../../components/custom-captcha/custom-captcha","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/logoff/logoff.json'] = {"navigationBarTitleText":"账号注销影响","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/logoffstatus/logoffstatus.json'] = {"navigationStyle":"custom","navigationBarTitleText":"","navigationBarTextStyle":"black","backgroundColor":"#fff","backgroundColorTop":"#fff","backgroundColorBottom":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/logouterror/logouterror.json'] = {"navigationBarTitleText":"","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"},"backgroundColor":"#fff"};
		__wxAppCode__['modules/account/pages/me/me.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","backgroundColor":"#f8f8f8","backgroundColorTop":"#fff","backgroundColorBottom":"#f8f8f8","usingComponents":{"tms-me":"../../../car/components/me/me","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"},"componentPlaceholder":{"tms-me":"view"}};
		__wxAppCode__['modules/account/pages/phoneauth/phoneauth.json'] = {"navigationBarTitleText":"手机号授权","backgroundColor":"#fff","backgroundColorTop":"#fff","backgroundColorBottom":"#fff","usingComponents":{"custom-captcha":"../../components/custom-captcha/custom-captcha","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/showresult/showresult.json'] = {"navigationBarTitleText":"","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/showsuccess/showsuccess.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/unbind/unbind.json'] = {"navigationBarTitleText":"解绑车辆","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/unlink/unlink.json'] = {"navigationBarTitleText":"解除车厂账号关联","backgroundColor":"#fff","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/account/pages/updatephone/updatephone.json'] = {"navigationBarTitleText":"用户信息","disableScroll":true,"usingComponents":{"custom-captcha":"../../components/custom-captcha/custom-captcha","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};	var __wxAppConsole__ = console;definePlugin("plugin://wx3acdde82f7cf0e6e", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20200413_syb_scopedata*/global.__wcc_version__='v0.5vv_20200413_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx3acdde82f7cf0e6e=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx3acdde82f7cf0e6e:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(o.constructor===String||o.constructor===Boolean||o.constructor===Number) return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(o.hasOwnProperty(k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&o.constructor===Function){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx3acdde82f7cf0e6e || [];
function gz$gwx_wx3acdde82f7cf0e6e_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1
__WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_1
}
function gz$gwx_wx3acdde82f7cf0e6e_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2
__WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx3acdde82f7cf0e6e_2
}
__WXML_GLOBAL__.ops_set.$gwx_wx3acdde82f7cf0e6e=z;
__WXML_GLOBAL__.ops_init.$gwx_wx3acdde82f7cf0e6e=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./components/captcha.wxml','./pages/hello-page.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx3acdde82f7cf0e6e_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx3acdde82f7cf0e6e_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}

				global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/components/captcha.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/components/captcha.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './components/captcha.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/components/captcha.wxml'] = $gwx_wx3acdde82f7cf0e6e( './components/captcha.wxml' );
		global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package-lock.json'] = {"name":"plugin","version":"1.0.0","lockfileVersion":1,"requires":true,"dependencies":{"@tencent/aegis-core":{"version":"1.34.8","resolved":"https://mirrors.tencent.com/npm/@tencent/aegis-core/-/@tencent/aegis-core-1.34.8.tgz","integrity":"sha512-nj9sN8ak0BKclEnI/EFRrPgRP13+gmMnETwoIdZlSUDC5x9a4Ot+UlpU+vA+6nDPr33SJcLCq+3nFw1tcYGQYw\x3d\x3d"},"@tencent/aegis-mp-sdk":{"version":"1.34.8","resolved":"https://mirrors.tencent.com/npm/@tencent/aegis-mp-sdk/-/@tencent/aegis-mp-sdk-1.34.8.tgz","integrity":"sha512-fBX+cNM8k39AWiRaFRxfQme2U2oKxOd1Nu7+5VndN7ARKJqcF09o9YuvUeFbHvDZRym76+V7qwRRZzN9ZH/kFQ\x3d\x3d","requires":{"@tencent/aegis-core":"^1.34.8"}}},"__warning__":"无效的 page.json [\"name\"]、page.json [\"version\"]、page.json [\"lockfileVersion\"]、page.json [\"requires\"]、page.json [\"dependencies\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package-lock.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './package-lock.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package-lock.wxml'] = $gwx_wx3acdde82f7cf0e6e( './package-lock.wxml' );
		global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package.json'] = {"name":"plugin","version":"1.0.0","description":"","main":"index.js","scripts":{"test":"echo \"Error: no test specified\" \x26\x26 exit 1"},"keywords":[],"author":"","license":"ISC","dependencies":{"@tencent/aegis-mp-sdk":"^1.34.8"},"__warning__":"无效的 page.json [\"name\"]、page.json [\"version\"]、page.json [\"description\"]、page.json [\"main\"]、page.json [\"scripts\"]、page.json [\"keywords\"]、page.json [\"author\"]、page.json [\"license\"]、page.json [\"dependencies\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './package.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/package.wxml'] = $gwx_wx3acdde82f7cf0e6e( './package.wxml' );
		global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/pages/hello-page.json'] = {};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/pages/hello-page.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './pages/hello-page.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/pages/hello-page.wxml'] = $gwx_wx3acdde82f7cf0e6e( './pages/hello-page.wxml' );
		global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/plugin.json'] = {"publicComponents":{"captcha":"components/captcha"},"pages":{"hello-page":"pages/hello-page"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/plugin.wxml'] = [$gwx_wx3acdde82f7cf0e6e, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx3acdde82f7cf0e6e/plugin.wxml'] = $gwx_wx3acdde82f7cf0e6e( './plugin.wxml' );
	
				define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			}); 
		define("@babel/runtime/helpers/arrayWithHoles.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _arrayWithHoles(r){if(Array.isArray(r))return r}module.exports=_arrayWithHoles; 
 			}); 
		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _classCallCheck(a,l){if(!(a instanceof l))throw new TypeError("Cannot call a class as a function")}module.exports=_classCallCheck; 
 			}); 
		define("@babel/runtime/helpers/createClass.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _defineProperties(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),e}module.exports=_createClass; 
 			}); 
		define("@babel/runtime/helpers/interopRequireDefault.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _interopRequireDefault(e){return e&&e.__esModule?e:{default:e}}module.exports=_interopRequireDefault; 
 			}); 
		define("@babel/runtime/helpers/interopRequireWildcard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var _typeof=require("./typeof");function _getRequireWildcardCache(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return _getRequireWildcardCache=function(){return e},e}function _interopRequireWildcard(e){if(e&&e.__esModule)return e;if(null===e||"object"!==_typeof(e)&&"function"!=typeof e)return{default:e};var r=_getRequireWildcardCache();if(r&&r.has(e))return r.get(e);var t={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if(Object.prototype.hasOwnProperty.call(e,i)){var o=n?Object.getOwnPropertyDescriptor(e,i):null;o&&(o.get||o.set)?Object.defineProperty(t,i,o):t[i]=e[i]}return t.default=e,r&&r.set(e,t),t}module.exports=_interopRequireWildcard; 
 			}); 
		define("@babel/runtime/helpers/iterableToArrayLimit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _iterableToArrayLimit(r,t){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(r)){var e=[],i=!0,o=!1,l=void 0;try{for(var n,a=r[Symbol.iterator]();!(i=(n=a.next()).done)&&(e.push(n.value),!t||e.length!==t);i=!0);}catch(r){o=!0,l=r}finally{try{i||null==a.return||a.return()}finally{if(o)throw l}}return e}}module.exports=_iterableToArrayLimit; 
 			}); 
		define("@babel/runtime/helpers/nonIterableRest.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _nonIterableRest(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableRest; 
 			}); 
		define("@babel/runtime/helpers/slicedToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayWithHoles=require("./arrayWithHoles"),iterableToArrayLimit=require("./iterableToArrayLimit"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableRest=require("./nonIterableRest");function _slicedToArray(r,e){return arrayWithHoles(r)||iterableToArrayLimit(r,e)||unsupportedIterableToArray(r,e)||nonIterableRest()}module.exports=_slicedToArray; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof(o){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?module.exports=_typeof=function(o){return typeof o}:module.exports=_typeof=function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			}); 
		define("common/event-motion.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../@babel/runtime/helpers/classCallCheck"),t=require("../@babel/runtime/helpers/createClass"),r=function(){function r(t){e(this,r),this.startPos=t}return t(r,[{key:"move",value:function(e){return[e[0]-this.startPos[0],e[1]-this.startPos[1]]}}]),r}();exports.default=r; 
 			}); 
		define("common/languge-chooser.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../@babel/runtime/helpers/classCallCheck"),t=require("../@babel/runtime/helpers/createClass"),r=function(){function r(t,a){e(this,r),this.keys=t,this.content=a,this.curLanguagePack={}}return t(r,[{key:"init",value:function(e){var t=e.toLowerCase().replace(/_/g,"-"),r=this.langExist(t);r||(r="en");for(var a=this.content[r],n=0;n<this.keys.length;n++)this.curLanguagePack[this.keys[n]]=a[n];"ar"!==r&&"he"!==r&&"iw"!==r||(this.rightToLeft=!0),this.currentLanguage=r}},{key:"langExist",value:function(e){var t=e;return/-/.test(e)&&(t=e.split("-")[0]),this.content[e]?e:!!this.content[t]&&t}},{key:"getWord",value:function(e){var t=this.curLanguagePack[e];return Array.isArray(t)?t[Math.floor(Math.random()*t.length)]:t}}]),r}();exports.default=r; 
 			}); 
		define("common/showHideBehaviors.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var s=Behavior({data:{showModalClass:"",showPopup:"",showLoading:"",showLoadingCover:"",showloadingError:"",showVerifySuccess:"",showVerifyError:"",hiddenBgClass:"hidden-bg",showTeamSloganClass:"",tip:""},methods:{showOverlay:function(){this.setData({showModalClass:"show-modal"})},hideOverlay:function(){this.setData({showModalClass:""})},showPopup:function(){this.setData({showPopup:"show-popup"})},hidePopup:function(){this.setData({showPopup:""})},showLoading:function(){this.setData({showLoading:"show-loading"})},hideLoading:function(){this.setData({showLoading:""})},hideBgByOpacity:function(){this.setData({hiddenBgClass:"hidden-bg"})},showBgWithOpacity:function(){this.setData({hiddenBgClass:""})},showTeamSlogan:function(){this.setData({showTeamSloganClass:""})},hideTeamSlogan:function(){this.setData({showTeamSloganClass:"hidden"})},showTip:function(s){this.setData({tip:s,showTeamSloganClass:"hidden"})},hideTip:function(){this.setData({tip:"",showTeamSloganClass:""})},changeCoverStatus:function(s){var o={showLoadingCover:"",showloadingError:"",showVerifySuccess:"",showVerifyError:""},a={loading:"showLoadingCover",error:"showloadingError",success:"showVerifySuccess",verifyError:"showVerifyError"}[s];a&&(o[a]="show-block"),this.setData(o)}}});exports.default=s; 
 			}); 
		define("components/language-pack.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.keys=exports.all=void 0;exports.keys=["c1","c2","c3","c4","c5","c6","c7","c8","c9","c10","c11","c12","c13","c14","c15","c16","c17","c18","c19","c20","puzzle1","puzzle2","puzzle3","puzzle4","puzzle5","puzzle6","puzzle7","puzzle8","puzzle9","puzzle10","c21","c22","c23"];var e=["点击开始验证","安全验证","验证成功，精准无敌了！","问题反馈","换一张图片","验证","请点击重新加载","网络超时，请重试","验证错误，请重新验证","验证码","返回","正在验证...","当前网络较差，请点击刷新按钮重试","图片加载失败，请点击刷新","正在验证","验证成功，精准无敌了！","刷新","关闭","反馈","刷新过多，请点击重试","请向右拖动滑块完成拼图","验证错误，请重试","拖动滑块到最右边","请再次拖动滑块到最右边","请拖动滑块到最右边","拖动下方滑块完成拼图","请控制拼图块对齐缺口","这题有点难呢，已为您更换题目",["拼图块半路丢了，再试一次吧","再试一次，拼得比上次更准些","网络恍惚了一下，再试一次吧"],"图片加载失败，请点击刷新","验证成功","刷新过多","网络恍惚了一下(+)，再试一次吧"],a=["לחצו בכדי לאמת","אימות אבטחה","האימות עבר בהצלחה","משוב","רענן","לאמת","לחצו בכדי לטעון מחדש","שגיאת זמן. אנא נסו שוב","טעות באימות. אנא נסו שוב","קוד אימות","חזרה","מאמת","רשת לא יציבה. לחצו על רענן בכדי לנסות שוב","הטעינה נכשלה. לחצו על התמונה בכדי לטעון מחדש","מאמת",["+s בוזבז. ניצחת את הבזק!","+s בוזבז. מושלם!","האימות עבר בהצלחה"],"רענן","סגור","משוב","מרענן לעתים קרובות מידי. לחצו בכדי לנסות שוב","גררו את מחוון לימין בכדי להשלים את הפאזל","טעות באימות. אנא נסו שוב","גררו את המחוון למשבצת בימין הקיצון","גררו זאת עוד פעם","גררו את המחוון למשבצת בימין הקיצון","גררו את המחוון למטה בכדי להשלים את הפאזל","הכניסו את החתיכה ישר את המשבצת","זה נראה טיפה קשה. נסו את זה במקום",["התיכה הלכה לאיבוד. נסו שוב","נסו שוב וודאו שזה מתאים יותר במדויק","רשת לא יציבה. נסו שוב"],"הטעינה נכשלה. לחצו על התמונה בכדי לרענן","האימות עבר בהצלחה","מרענן לעתים קרובות מידי","רשת לא יציבה. (+)נסו שוב"],i=["Ketuk untuk memverifikasi","Verifikasi Keamanan","Verifikasi berhasil","Masukan","Refresh","Verifikasi","Ketuk untuk memuat ulang","Waktu habis. Coba lagi.","Error verifikasi. Coba lagi.","Kode Verifikasi","Kembali","Memverifikasi...","Jaringan tidak stabil. Ketuk Refresh.","Gagal memuat. Ketuk gambar untuk merefresh.","Memverifikasi",["+s dihabiskan. Flash pun Anda kalahkan!","+s dihabiskan. Sempurna!","Verifikasi berhasil"],"Refresh","Tutup","Masukan","Terlalu sering merefresh. Ketuk untuk mencoba lagi.","Geser slider ke kanan untuk menyelesaikan puzzle.","Verifikasi gagal. Coba lagi.","Geser slider ke slot paling kanan","Geser sekali lagi","Geser slider ke slot paling kanan","Geser slider di bawah untuk menyelesaikan puzzle","Letakkan potongan puzzle ke dalam slot","Sepertinya agak sulit. Coba yang ini.",["Potongannya tidak sesuai. Coba lagi.","Coba lagi, pastikan lebih pas","Jaringan tidak stabil. Coba lagi."],"Gagal memuat. Ketuk gambar untuk merefresh.","Verifikasi berhasil","Terlalu sering merefresh.","Jaringan tidak stabil(+). Coba lagi."],r={"zh-cn":e,zh:e,"zh-hk":["點擊開始驗證","安全驗證","驗證成功，百分百精準！","問題意見反映","換一張圖片","驗證","請點擊重新加載","網絡逾時，請重試","驗證錯誤，請重新驗證","驗證碼","返回","正在驗證⋯","目前網絡較差，請點擊刷新按鈕重試","無法加載圖片，請點擊刷新","正在驗證","驗證成功，百分百精準！","刷新","關閉","意見反映","刷新次數過多，請點擊重試","請向右拖動滑塊完成拼圖","驗證錯誤，請重試","拖動滑塊到最右邊","請再次拖動滑塊到最右邊","請拖動滑塊到最右邊","拖動下方滑塊完成拼圖","請控制拼圖塊對齊缺口","這題有點難，已為你更換題目",["拼圖塊半路掉下了，再試一次吧","再試一次，要拼得比上次更準","網絡停頓了一下，再試一次吧"],"無法加載圖片，請點擊刷新","驗證成功","刷新次數過多","網絡停頓了一下(+)，再試一次吧"],"zh-tw":["點擊開始驗證","安全驗證","驗證成功，精準無敵了！","問題反映意見","換一張圖片","驗證","請點擊重新載入","網路逾時，請重試","驗證錯誤，請重新驗證","驗證碼","返回","正在驗證...","目前網路不穩，請點擊重新整理按鈕重試","圖片載入失敗，請點擊重新整理","正在驗證","驗證成功，精準無敵了！","重新整理","關閉","反映意見","重新整理次數過多，請點擊重試","請向右拖曳滑塊完成拼圖","驗證錯誤，請重試","將滑塊拖曳到最右邊","請再次將滑塊拖曳到最右邊","請將滑塊拖曳到最右邊","拖曳下方滑塊完成拼圖","請控制拼圖片對齊缺口","這題有點難，已為你更換題目",["拼圖片遺失了，請再試一次","再試一次，拼得比上次更準些","網路中斷了一下，再試一次吧"],"圖片載入失敗，請點擊重新整理","驗證成功","嘗試次數過多","網路中斷了一下(+)，再試一次吧"],en:["Tap to verify","Security Verification","Verification is successful","Feedback","Refresh","Verify","Tap to reload","Timeout. Try again.","Verification error. Try again.","Verification Code","Back","Verifying...","Unstable network. Tap Refresh to retry.","Loading failed. Tap the image to refresh.","Verifying","Verification is successful","Refresh","Close","Feedback","Refreshing too often. Tap to retry.","Drag the slider to the right to fix the puzzle.","Verification error. Try again.","Drag the slider to the rightmost slot","Drag it once more","Drag the slider to the rightmost slot","Drag the slider below to fit the puzzle piece","Put the piece right into the slot","That one seems a bit tough. Try this one.",["The piece got lost. Try again.","Try again and make it fit in more precisely","Unstable network. Try again."],"Loading failed. Tap the image to refresh.","Verification is successful","Refreshing too often","Unstable network(+). Try again."],"en-o":["Click here to verify","Security Verification","Verification success","Feedback","Refresh","Verify","Click to refresh","Network timed out. Please try again","Verification failed. Please try again","Captcha","Back","Verify...","Network is poor. Please try again later","Fail to load image, click to refresh","Verifying","Success! Great precision.","Refresh","Close","Help","Click to reopen captcha","Slide to complete the jigsaw","Verification failed. Please try again","Drag this arrow to the far right","Drag this arrow to the far right again","Please drag this arrow to the far right","Drag to complete the jigsaw","Please piece together the jigsaw","Try agian with refreshed image",["Something went wrong, please try again","Bad network connection, please try again","Our mistake, sorry to ask you try again"],"Fail to load image, click to refresh","Verification is successful","Refreshing too often","Our mistake(+), sorry to ask you try again"],ar:["انقر للتحقق","التحقق من الحماية","نجاح التحقق","تعقيب","تحديث","تحقق","انقر لإعادة اتحميل","انتهت المهلة. حاول مجددا","خلل في التحقق. أعد المحاولة","كود التحقق","عودة","جاري التحقق...","شبكة مضطربة. انقر على تحديث لإعادة المحاولة","فشل التحميل. انقر على الصورة للتحديث","جاري التحقق",["+ثا مضت. هزمت الفلاش!","+ثا مضت. رائع!","نجاح التحقق"],"تحديث","إغلاق","تعقيب","كثرة التحديث. انقر لإعادة المحاولة","اسحب المنزلقة لليمين لإتمام اللغز","خلل في التحقق. أعد المحاولة","اسحب المنزلقة إلى الفتحة في أقصى اليمين","اسحبها مرة أخرى","اسحب المنزلقة إلى الفتحة في أقصى اليمين","اسحب المنزلقة أسفله لإتمام اللغز","ضع القطعة مباشرة في الفتحة","هذه تبدو صعبة قليلا جرّب هذه",["لقد ضاعت هذه القطعة. حاول مجددا","أعد المحاولة و اجعلها تتناسب بشكل أدق","شبكة مضطربة. أعد المحاولة"],"فشل التحميل. انقر على الصورة للتحديث","نجاح التحقق","كثرة التحديث","شبكة مضطربة.(+) أعد المحاولة"],my:["အတည္ျပဳရန္ႏွိပ္ပါ","လံုၿခံဳေရးအတည္ျပဳျခင္း","အတည္ျပဳမႈ ေအာင္ျမင္ပါသည္","တုံ႔ျပန္ခ်က္","ျပန္ဖြင့္ရန္","အတည္ျပဳရန္","ျပန္ဖြင့္ရန္ႏွိပ္ပါ","ထပ္မံႀကိဳးစားပါ","အမွားအယြင္းရွိသျဖင့္ ထပ္မံႀကိဳးစားပါ","အတည္ျပဳရန္ Code","ေနာက္သို႔","အတည္ျပဳေနသည္...","ကြန္ရက္မတည္ၿငိမ္ပါ၊ ျပန္ဖြင့္ရန္ကို ႏွိပ္ပါ","ေဒတာရယူမႈ မေအာင္ျမင္ပါ။ ျပန္ဖြင့္ရန္ပံုကိုႏွိပ္ပါ","အတည္ျပဳေနသည္",["+s သံုးစြဲၿပီး။ သင္ Flash ကို အႏိုင္ယူလိုက္ပါၿပီ!","+s သံုးစြဲၿပီး။ ၿပီးျပည့္စံုပါတယ္!","အတည္ျပဳမႈ ေအာင္ျမင္ပါသည္"],"ျပန္ဖြင့္ရန္","ပိတ္ရန္","တုံ႔ျပန္ခ်က္","မၾကာခနျပန္ဖြင့္ေနရသည္။ ထပ္မံႀကိဳးစားရန္ႏွိပ္ပါ","ပေဟဠိျပည့္စံုေစရန္ စလိုက္ဒါကို ညာဘက္သို႔ဆြဲပါ","အမွားအယြင္းရွိသျဖင့္ ထပ္မံႀကိဳးစားပါ","စလိုက္ဒါကို ညာဘက္အစြန္ဆံုးကြက္သို႔ ဆြဲပါ","ေနာက္တစ္ႀကိမ္ထပ္ဆြဲပါ","စလိုက္ဒါကို ညာဘက္အစြန္ဆံုးကြက္သို႔ ဆြဲပါ","ပေဟဠိျပည့္စံုေစရန္ စလိုက္ဒါကို ေအာက္သုိ႔ဆြဲပါ","အကြက္တြင္းသို႔ မွန္ကန္ေအာင္ ထည့္သြင္းပါ","ထိုတစ္ခုက ခက္ခဲႏိုင္သျဖင့္ ဤတစ္ခုကို ႀကိဳးစားၾကည့္ပါ",["ထည့္ရမည့္အပိုင္းေပ်ာက္သြားသည္။ ထပ္မံႀကိဳးစားပါ","ထပ္မံႀကိဳးစားပါ၊ ေနရာပိုမိုတိက်ပါေစ","ကြန္ရက္မတည္ၿငိမ္ပါ၊ ထပ္မံႀကိဳးစားပါ"],"ေဒတာရယူမႈ မေအာင္ျမင္ပါ။ ျပန္ဖြင့္ရန္ပံုကိုႏွိပ္ပါ","အတည္ျပဳမႈ ေအာင္ျမင္ပါသည္","မၾကာခနျပန္ဖြင့္ေနရသည္။","ကြန္ရက္မတည္ၿငိမ္ပါ၊ ထပ္မံႀကိဳးစားပါ(+)"],fr:["Touchez pour vérifier","Vérification de sécurité","La vérification est réussie","Commentaire","Actualiser","Vérifier","Touchez pour recharger","Session expirée. Réessayez.","Erreur de vérification. Réessayez.","Code de vérification","Retour","Vérification...","Réseau instable. Touchez Actualiser pour réessayer.","Chargement échoué. Touchez l'image pour actualiser.","Vérification",["+s. Vous avez battu Lucky Luke !","+s. Parfait !","La vérification est réussie"],"Actualiser","Fermer","Commentaire","Trop actualisé. Touchez pour réessayer.","Glissez le curseur vers la droite pour terminer le puzzle.","Erreur de vérification. Réessayez.","Glissez le curseur le plus à droite possible","Glissez-la encore une fois","Glissez le curseur le plus à droite possible","Glissez le curseur ci-dessous pour terminer le puzzle","Emboîtez la pièce au bon endroit","Celui-ci était un peu dur. Essayez celui-là.",["La pièce a disparu. Réessayez.","Réessayez de mieux l'emboîter","Réseau instable. Réessayez."],"Chargement échoué. Touchez l'image pour actualiser.","La vérification est réussie","Trop actualisé","Réseau instable(+). Réessayez."],de:["Tippen zum Bestätigen","Sicherheitsbestätigung","Verifizierung erfolgreich","Feedback","Aktualisieren","Verifizieren","Tippen zum Neuladen","Zeitüberschreitung. Bitte nochmal versuchen.","Fehler bei Verifizierung. Bitte nochmal versuchen.","Verifzierung","Zurück","Wird verifziert …","Netzwerk instabil. Zum Wiederholen „Aktualisieren“.","Ladefehler. Zum Aktualisieren Bild antippen.","Wird verifiziert",["+s verbraucht. Schneller als der Blitz!","+s verbraucht. Perfekt!","Verifizierung erfolgreich"],"Aktualisieren","Schließen","Feedback","Zu oft aktualisiert. Tippen zum Wiederholen.","Um das Puzzle abzuschließen, Schieber nach rechts ziehen.","Fehler bei Verifizierung. Bitte nochmal versuchen.","Schieber in die Position ganz rechts ziehen","Noch einmal ziehen","Schieber in die Position ganz rechts ziehen","Zum Abschließen des Puzzles den Schieber unten bewegen","Das Stück rechts ins Fach stecken","Das scheint zu schwer zu sein. Versuchen Sie es hiermit.",["Das Stück ist verlorengegangen. Bitte nochmal versuchen.","Versuchen Sie es nochmal, so dass es genauer passt.","Netzwerk instabil. Bitte nochmal versuchen."],"Ladefehler. Zum Aktualisieren Bild antippen.","Verifizierung erfolgreich","Zu oft aktualisiert","Netzwerk instabil(+). Bitte nochmal versuchen."],he:a,iw:a,hi:["सत्यापित करने के लिए टैप करें","सुरक्षा सत्यापन","सत्यापन सफल","फीडबैक","रीफ्रेश करें","सत्यापित करें","रीलोड करें","टाइमआउट। पुनः प्रयास करें","सत्यापन त्रुटि। पुनः प्रयास करें","सत्यापन कोड","पीछे","सत्यापन जारी...","अस्थाई नेटवर्क। रीफ्रेश टैप कर दुबारा कोशिश करें","लोड नहीं ओ पाया। चित्र पर टैप कर रीफ्रेश करें","सत्यापित हो रहा है",["+s खर्च हुआ। आपने फ्लैश को हरा दिया!","+s खर्च हुआ। बहुत अच्छा!","सत्यापन सफल हुआ"],"रीफ्रेश करें","बंद करें","सुझाव","अक्सर रीफ्रेश हो रहा है। टैप कर दुबारा कोशिश करें।","पहेली पूरा करने के लिए स्लाइडर दाएं खींचें","सत्यापन त्रुटि। पुनः कोशिश करें","सबसे दाएं वाले खाने में स्लाईडर खींचें","इसे एक बार फिर से खींचे","सबसे दाएं खाने में स्लाइडर खींच के ले जाएं","पहेली पूरा करने के लिए स्लाइडर नीचे खींचें","इस टुकड़े को दाएं के खाने में रखें","यह थोड़ा कठिन है। इसे आजमाएं",["यह टुकड़ा खो गया है। पुनः प्रयास करें","दुबारा कोशिश करें और इसे बेहतर तरीके से मिलाएं","अस्थाई नेटवर्क। पुनः प्रयास करें"],"लोड नहीं हो पाया। रीफ्रेश करने के लिए टैप करें","सत्यापन सफल","अक्सर रीफ्रेश हो रहा है।","अस्थाई नेटवर्क। पुनः प्रयास करें(+)"],id:i,in:i,it:["Tocca per verificare","Verifica di sicurezza","Verifica completata","Opinioni","Aggiorna","Verifica","Tocca per ricaricare","Scaduto, riprova.","Errore di verifica, riprova","Codice di verifica","Indietro","Verifica in corso","Rete instabile. Tocca Aggiorna per riprovare.","Caricamento fallito. Tocca immagine per aggiornare.","Verifica in corso",["+s spesi. Hai battuto il Flash!","+s spesi. Perfetto!","Verifica completata"],"Aggiorna","Chiudi","Opinioni","Aggiornam. troppo frequente, tocca per riprovare.","Trascina dispos. scorrim. a destra per completare il puzzle.","Errore di verifica, riprova.","Trascina dispos. di scorrimento verso lo slot più a destra","Trascinalo un'altra volta","Trascina dispos. di scorrimento verso lo slot più a destra","Trascina dispos. scorrim. in basso per completare il puzzle","Inserisci il pezzo nello slot","Quello sembra difficile, prova con questo.",["Il pezzo si è perso, riprova.","Riprova e fallo entrare meglio","Rete instabile, riprova."],"Caricamento non riuscito, tocca l'immagine per aggiornare.","Verifica completata","Troppo frequente","Rete instabile(+), riprova."],ja:["タップして認証してください","セキュリティ認証","認証が正常に完了","フィードバック","更新","認証","タップして再度読み込んでください","タイムアウトしました，もう一度お試しください","認証エラー，もう一度お試しください","認証コード","戻る","認証中…","接続が不安定です，更新をタップしてください","読み込み失敗，画像をタップして更新してください","認証中",["+s秒で完成。電光石火の速さ！","+s秒で完成。完璧！","認証が正常に完了"],"更新","閉じる","フィードバック","更新頻度が高すぎます，タップして再試行してください","スライダーを右にドラッグしてパズルを完成させます","認証エラー，もう一度お試しください","スライダーを右端のスロットにドラッグしてください","もう一度ドラッグしてください","スライダーを右端のスロットにドラッグしてください","スライダーをドラッグしてパズルを完成させてください","ピースをスロットにはめてください","少し難しいようですね，こちらをお試しください",["ピースが失われました，もう一度お試しください","もう一度お試しになり，もっと正確にはめてください","接続が不安定です，もう一度お試しください"],"読み込み失敗，画像をタップして更新してください","認証が正常に完了","更新頻度が高すぎます","接続が不安定です(+)，もう一度お試しください"],ko:["탭해서 인증","보안 인증","인증 성공","피드백","새로고침","인증","탭해서 리로드","시간 초과. 다시 시도하세요. ","인증 오류. 다시 시도하세요. ","인증 코드","뒤로가기","인증 중...","네트워크가 불안정합니다. 새로고침을 탭해서 재시도. ","로딩에 실패했습니다. 이미지를 탭해서 새로고침. ","인증 중",["+s을/를 썼습니다. Flash에게 이기셨어요!","+s을/를 썼습니다. 완벽합니다!","인증 성공"],"새로고침","닫기","피드백","새로고침이 너무 잦습니다. 탭해서 재시도. ","슬라이더를 우측으로 드래그해서 퍼즐을 완료하세요","인증 오류. 다시 시도하세요. ","슬라이더를 우측 끝 슬롯으로 드래그하세요","한 번 더 드래그하세요","슬라이더를 우측 끝 슬롯으로 드래그하세요","아래 슬라이더를 드래그해서 퍼즐을 완료하세요","조각을 슬롯에 정확히 넣으세요","그건 좀 어려워 보이네요. 이걸 해 보세요. ",["조각이 없어졌습니다. 다시 시도하세요. ","다시 시도해서 정확히 맞춰 보세요","네트워크가 불안정합니다. 다시 시도하세요. "],"로딩에 실패했습니다. 이미지를 탭해서 새로고침. ","인증 성공","새로고침이 너무 잦습니다","네트워크가 불안정합니다(+). 다시 시도하세요. "],lo:["ແຕະເພື່ອຢືນຢັນ","ການຢືນຢັນຄວາມປອດໄພ","ການຢືນຢັນໄດ້ສຳເລັດແລ້ວ","ຂໍ້ສະເໜີແນະ","ຟື້ນຟູຄືນ","ຢືນຢັນ","ແຕະເພື່ອໂຫຼດ","ໝົດເວລາ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ","ການຢືນຢັນບໍ່ຖືກຕ້ອງ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ","ການຢືນຢັນລະຫັດຜ່ານ","ກັບຄືນ","ກຳລັງຢືນຢັນ...","ເຄືອຂ່າຍບໍ່ຖືກຕ້ອງ. ແທັບໃສ່ຟື້ນຟູຄືນເພື່ອລອງໃໝ່ອີກຄັ້ງ","ການດາວໂຫຼດຫຼົ້ມເຫຼວ. ແຕະໃສ່ຮູບພາບເພື່ອຟື້ນຟູຄືນໃໝ່","ກຳລັງຢືນຢັນ",["+ໃຊ້ຈ່າຍຮຽບຮ້ອຍແລ້ວ. ທ່ານຊະນະແຟລຊ!","+ໃຊ້ຈ່າຍຮຽບຮ້ອຍແລ້ວ. ສົມບູນແບບ!","ການຢືນຢັນໄດ້ສຳເລັດແລ້ວ"],"ຟື້ນຟູຄືນ","ປິດ","ຂໍ້ສະເໜີແນະ","ຟື້ນຟູຄືນເລື້ອຍໆ. ແທັບໃສ່ລອງໃໝ່ອີກຄັ້ງ","ລາກແຖບເລື່ອນໄປທາງຂວາເພື່ອສຳເລັດການປິດ","ການຢືນຢັນບໍ່ຖືກຕ້ອງ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ","ລາກແຖບເລື່ອນໄປຍັງຊ່ອງຂວາສຸດ","ລາກໄປອີກຄັ້ງໜຶ່ງ","ລາກແຖບເລື່ອນໄປຍັງຊ່ອງຂວາສຸດ","ລາກແຖບເລື່ອນໄປທາງຂວາເພື່ອສຳເລັດການປິດ","ວາງຊິ້ນສ່ວນໄວ້ໃນຊ່ອງວ່າງ","ສິ່ງນັ້ນເບິ່ງຄືວ່າບິດຍາກ. ກະລຸນາລອງອັນໃໝ່",["ຊິ້ນສ່ວນຫາຍໄປ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ","ກະລຸນາລອງໃໝ່ອີກຄັ້ງ ແລະເຮັດໃຫ້ມັນກັບເຂົ້າຫາກັນຢ່າງຖືກຕ້ອງ","ເຄືອນຂ່າຍບໍ່ຖືກຕ້ອງ. ກະລຸນາລອງໃໝ່ອີກຄັ້ງ"],"ການດາວໂຫຼດຫຼົ້ມເຫຼວ. ແຕະໃສ່ຮູບພາບເພື່ອຟື້ນຟູຄືນໃໝ່","ການຢືນຢັນໄດ້ສຳເລັດແລ້ວ","ຟື້ນຟູຄືນເລື້ອຍໆ","ເຄືອນຂ່າຍບໍ່ຖືກຕ້ອງ(+). ກະລຸນາລອງໃໝ່ອີກຄັ້ງ"],ms:["Ketik untuk sahkan","Pengesahan Keselamatan","Pengesahan berjaya","Maklum balas","Segar Semula","Sahkan","Ketik untuk muat semula","Tamat masa. Cuba lagi.","Ralat pengesahan. Cuba lagi.","Kod Pengesahan","Kembali","Mengesahkan...","Rangkaian tak stabil. Ketik Segar Semula utk cuba.","Gagal memuatkan. Ketik imej untuk segar semula.","Mengesahkan",["+s dibelanjakan. Anda sangat Pantas!","+s dibelanjakan. Sempurna!","Pengesahan berjaya"],"Segar Semula","Tutup","Maklum balas","Terlalu kerap segar semula. Ketik utk cuba semula.","Seret peluncur ke kanan untuk selesaikan teka-teki","Ralat pengesahan. Cuba lagi.","Seret peluncur ke slot paling kanan","Seret sekali lagi","Seret peluncur ke slot paling kanan","Seret peluncur di bawah untuk selesaikan teka-teki","Letakkan kepingan ke dalam slot","Nampaknya yang itu agak sukar. Cuba yang ini.",["Kepingan telah hilang. Cuba lagi.","Cuba lagi dan jadikannya sesuai dengan lebih tepat","Rangkaian tak stabil. Cuba lagi."],"Gagal memuatkan. Ketik imej untuk segar semula.","Pengesahan berjaya","Terlalu kerap segar semula","Rangkaian tak stabil(+). Cuba lagi."],pl:["Dotknij, aby zweryfikować","Weryfikacja bezpieczeństwa","Weryfikacja powiodła się","Opinia","Odśwież","Weryfikuj","Dotknij, aby wczytać ponownie","Przekroczono limit czasu. Spróbuj ponownie.","Błąd weryfikacji. Spróbuj ponownie.","Kod weryfikacyjny","Wstecz","Weryfikowanie...","Niestabilna sieć. Dotknij „Odśwież”, aby ponowić.","Błąd wczytywania. Dotknij obrazu, aby odświeżyć.","Weryfikowanie",["+s wydano. Pokonałeś(-aś) Flasha!","+s wydano. Idealnie!","Pomyślnie zweryfikowano"],"Odśwież","Zamknij","Opinia","Za często odświeżasz. Dotknij, aby ponowić.","Przeciągnij suwak w prawo, aby dokończyć układankę","Błąd weryfikacji. Spróbuj ponownie.","Przeciągnij suwak do miejsca najdalej po prawej","Przeciągnij jeszcze raz","Przeciągnij suwak do miejsca najdalej po prawej","Przeciągnij poniższy suwak, aby dokończyć układankę","Włóż kawałek na jego miejsce","Ta wydaje się trochę za trudna. Spróbuj tej.",["Kawałek się zgubił. Spróbuj ponownie.","Spróbuj ponownie i spróbuj dopasować dokładniej","Niestabilna sieć. Spróbuj ponownie."],"Logowanie nie powiodło się. Dotknij obrazu, aby odświeżyć.","Weryfikacja powiodła się","Za często odświeżasz","Niestabilna sieć(+). Spróbuj ponownie."],pt:["Toque para verificar","Verificação de Segurança","Verificado com sucesso","Feedback","Atualizar","Verificar","Toque para recarregar","Tempo esgotado. Tente de novo.","Erro na verificação. Tente de novo.","Código de Verificação","Voltar","Verificando...","Rede instável. Toque em Atualizar e tente de novo.","Falha ao carregar. Toque na imagem para atualizar.","Verificando",["+s gasto. Mais rápido que o Flash!","+s gasto. Perfeito!","Verificado com sucesso"],"Atualizar","Fechar","Feedback","Atualizando muito. Toque para tentar de novo.","Arrastre o slider para a direita para completar o puzzle.","Erro de verificação. Tente de novo.","Arrastre o slider para o slot mais à direita","Arrastre mais uma vez","Arrastre o slider para o slot mais à direita","Arrastre o slider abaixo para completar o puzzle","Coloque a peça na sua posição","Esse parece ser difícil. Tente este.",["A peça foi perdida. Tente de novo.","Tente de novo e encaixe com mais precisão","Rede instável. Tente de novo."],"Falha ao carregar. Toque na imagem para atualizar.","Verificado com sucesso","Atualizando muito","Rede instável(+). Tente de novo."],ru:["Для проверки нажмите","Проверка в целях безопасности","Проверка пройдена","Отзыв","Обновить","Проверить","Нажмите для повтора загрузки","Время вышло. Повторите попытку.","Ошибка при проверке. Повторите попытку.","Проверочный код","Назад","Проверка...","Нестабильная сеть. Для повтора нажмите Обновить.","Ошибка загрузки. Чтобы обновить, нажмите картинку.","Проверка",["Потрачено +s. Вы быстрее молнии!","Потрачено +s. Отлично!","Проверка пройдена"],"Обновить","Закрыть","Отзыв","Слишком частое обновление. Для повтора нажмите.","Передвиньте бегунок вправо, чтобы сложить паззл","Ошибка при проверке. Повторите попытку.","Передвиньте бегунок в самое правое положение","Передвиньте его еще раз","Передвиньте бегунок в самое правое положение","Передвиньте бегунок ниже, чтобы сложить паззл","Поместите деталь точно на ее место","Похоже, что эта не входит. Попробуйте другую.",["Эта деталь потерялась. Повторите попытку.","Повторите попытку и подберите ее точнее.","Нестабильная сеть. Повторите попытку."],"Ошибка загрузки. Чтобы обновить, нажмите картинку.","Проверка пройдена","Слишком частое обновление","Нестабильная сеть(+). Повторите попытку."],es:["Toca para verificar","Verificación de seguridad","Verificación correcta","Comentarios","Actualizar","Verificar","Toca para volver a cargar","Tiempo agotado. Intenta de nuevo.","Error de verificación. Intenta de nuevo.","Código de verificación","Atrás","Verificando...","Red inestable. Toca Actualizar para reintentar.","Error de carga. Toca la imagen para actualizar.","Verificando",["+s usados. ¡Has vencido al relámpago!","+s usados. ¡Perfecto!","Verificación correcta"],"Actualizar","Cerrar","Comentarios","Actualización muy frecuente. Toca para reintentar.","Arrastra el deslizador a la derecha para completar el puzzle","Error de verificación. Intenta de nuevo.","Arrastra el deslizador al espacio de la derecha","Arrastra una vez más","Arrastra el deslizador al espacio de la derecha","Arrastra el siguiente deslizador para completar el puzzle","Coloca la pieza justo en el espacio","Ese parece un poco difícil. Prueba con este.",["La pieza se ha perdido. Intenta de nuevo.","Intenta de nuevo y hazla encajar con más precisión","Red inestable. Intenta de nuevo."],"Error de carga. Toca la imagen para actualizar.","Verificación correcta","Actualización muy frecuente","Red inestable(+). Intenta de nuevo."],th:["แตะเพื่อยืนยัน","การยืนยันความปลอดภัย","การยืนยันสำเร็จแล้ว","คำติชม","รีเฟรช","ยืนยัน","แตะเพื่อโหลดซ้ำ","หมดเวลา ลองอีกครั้ง","ข้อผิดพลาดในการยืนยัน ลองอีกครั้ง","รหัสยืนยัน","กลับ","กำลังยืนยัน...","เครือข่ายไม่เสถียร แตะรีเฟรชเพื่อลองอีกครั้ง","การโหลดล้มเหลว แตะที่รูปภาพเพื่อรีเฟรช","กำลังยืนยัน",["ใช้ไปแล้ว +s คุณชนะแฟลช!","ใช้ไปแล้ว +s เพอร์เฟค!","การยืนยันสำเร็จแล้ว"],"รีเฟรช","ปิด","คำติชม","รีเฟรชบ่อยเกินไป แตะเพื่อลองใหม่","ลากแถบเลื่อนไปทางขวาเพื่อตอบปริศนาให้เสร็จสิ้น","ข้อผิดพลาดในการยืนยัน ลองอีกครั้ง","ลากแถบเลื่อนไปที่ช่องด้านขวาสุด","ลากอีกครั้ง","ลากแถบเลื่อนไปที่ช่องด้านขวาสุด","ลากแถบเลื่อนด้านล่างเพื่อตอบปริศนาให้เสร็จสิ้น","วางชิ้นส่วนในช่องที่ถูกต้อง","อันนั้นดูเหมือนจะยากหน่อย ลองอันนี้",["ชิ้นส่วนหายไป ลองอีกครั้ง","ลองอีกครั้งและทำให้มันพอดียิ่งขึ้น","เครือข่ายไม่เสถียร ลองอีกครั้ง"],"การโหลดล้มเหลว แตะที่รูปภาพเพื่อรีเฟรช","การยืนยันสำเร็จแล้ว","รีเฟรชบ่อยเกินไป","เครือข่ายไม่เสถียร(+) ลองอีกครั้ง"],tr:["Doğrulamak için dokun","Güvenlik Doğrulaması","Doğrulama başarılı","Geri bildirim","Yenile","Doğrula","Yeniden yüklemek için dokun","Zaman aşımı. Tekrar dene.","Doğrulama hatası. Tekrar dene.","Doğrulama Kodu","Geri","Doğrulanıyor","İstikrarsız bağlantı. Denemek için Yenile'ye dokun.","Yükleme başarısız. Yenilemek için görsele dokun.","Doğrulanıyor",["+s harcandı. Flash'i geçtin!","+s harcandı. Mükemmel!","Doğrulama başarılı"],"Yenile","Kapat","Geri bildirim","Yenilemeler çok sık. Tekrar denemek için dokun.","Bulmacayı çözmek için kaydırıcıyı sağa sürükle","Doğrulama hatası. Tekrar dene.","Kaydırıcıyı en sağdaki yuvaya kadar sürükle","Bir kez daha sürükle","Kaydırıcıyı en sağdaki yuvaya kadar sürükle","Bulmacayı tamamlamak için alttaki kaydırıcıyı sürükle","Parçayı yuvaya tam olarak yerleştir","Bu biraz zor görünüyor. Şunu dene.",["Parça kayboldu. Tekrar dene.","Tekrar dene ve daha iyi yerleştirmeye çalış","İstikrarsız bağlantı. Tekrar dene."],"Yükleme başarısız. Yenilemek için görsele dokun.","Doğrulama başarılı","Yenilemeler çok sık","İstikrarsız bağlantı(+). Tekrar dene."],vi:["Nhấn để xác minh","Xác minh bảo mật","Xác minh thành công","Phản hồi","Làm mới","Xác minh","Nhấn để tải lại","Đã hết giờ. Hãy thử lại.","Có lỗi xác minh. Hãy thử lại.","Mã xác minh","Quay lại","Đang xác minh...","Mạng không ổn định. Hãy nhấn Làm mới để thử lại.","Tải không thành công. Hãy nhấn vào hình để làm mới.","Đang xác minh",["+s đã sử dụng. Bạn đã thắng The Flash!","+s đã sử dụng. Thật hoàn hảo!","Xác minh thành công"],"Làm mới","Đóng","Phản hồi","Làm mới quá thường xuyên. Hãy nhấn để thử lại.","Kéo thanh trượt sang phải để hoàn tất câu đố","Có lỗi xác minh. Hãy thử lại.","Kéo thanh trượt sang vị trí ngoài cùng bên phải","Hãy kéo nó một lần nữa","Kéo thanh trượt sang vị trí ngoài cùng bên phải","Kéo thanh trượt bên dưới để hoàn tất câu đố","Đặt miếng ghép vào đúng vị trí","Cái đó có vẻ hơi khó. Hãy thử cái này.",["Mảnh ghép đã bị thất lạc. Hãy thử lại.","Hãy thử lại và ghép nó vào chính xác hơn","Mạng không ổn định. Hãy thử lại."],"Tải không thành công. Hãy nhấn vào hình để làm mới.","Xác minh thành công","Làm mới quá thường xuyên","Mạng không ổn định(+). Hãy thử lại."]};exports.all=r; 
 			}); 
		define("components/moving-item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getNewIconItem=void 0;var s=require("../@babel/runtime/helpers/slicedToArray"),e=require("../@babel/runtime/helpers/classCallCheck"),t=require("../@babel/runtime/helpers/createClass");exports.getNewIconItem=function(s){return"rotate"===s.type?new o(s):new i(s)};var i=function(){function i(s){e(this,i);var t=s.id,o=s.initPos,n=s.initCssPos,a=s.onChange,r=s.boundary,h=s.moveConfig;this.id=t,this.onChange=a,this.boundary=r,this.moveConfig=h,this.initPos=o,this.initCssPos=n,this.startCssPos=n,this.curCssPos=n,this.boundSlaves=[],this.movingStartCssPos=[],this.savedPos=[]}return t(i,[{key:"bindSlave",value:function(s){this.boundSlaves.push(s)}},{key:"checkMoveBoundary",value:function(s,e){var t=s[0],i=s[1],o=this.startCssPos[0],n=this.startCssPos[1],a=this.moveConfig&&this.moveConfig.move_factor||[1,1],r=a[0],h=a[1],u="keep"===t?"keep":this.setInRange(o+t*r,[0,this.boundary[0]]),v="keep"===i?"keep":this.setInRange(n+i*h,[0,this.boundary[1]]),c=[u,v];if(0!==u&&u!==this.boundary[0]||(c[0]="keep"),0!==v&&v!==this.boundary[1]||(c[1]="keep"),e)for(var l=0;l<this.boundSlaves.length;l++){var C=this.boundSlaves[l].checkMoveBoundary(s);"keep"===C[0]&&(c[0]="keep"),"keep"===C[1]&&(c[1]="keep")}return this.savedPos=c,e&&this.moveItem(c,!0),c}},{key:"moveItem",value:function(e,t){var i=this.savedPos.slice(0),o=s(this.curCssPos,2),n=o[0],a=o[1];if("keep"===e[0]&&(i[0]=n),"keep"===e[1]&&(i[1]=a),this.onChange(i),this.curCssPos=i,t)for(var r=0;r<this.boundSlaves.length;r++)this.boundSlaves[r].moveItem(e)}},{key:"setInRange",value:function(s,e){var t=Math.max(s,e[0]);return Math.min(t,e[1])}},{key:"endMove",value:function(){this.startCssPos=this.curCssPos}},{key:"reInit",value:function(){this.onChange(this.initCssPos)}},{key:"resize",value:function(s){var e=s.initCssPos,t=s.boundary;this.initCssPos=e,this.startCssPos=e,this.curCssPos=e,this.boundary=t}},{key:"getReportData",value:function(s){var e=this.moveConfig&&this.moveConfig.data_type,t=[];if(e&&e.length>0)for(var i=0;i<e.length;i++){var o=e[i];if("DynAnswerType_POS"===o){var n=this.moveConfig&&this.moveConfig.move_factor||[1,1],a=n[0],r=n[1],h=parseInt(this.curCssPos[0]/s,10),u=parseInt(this.curCssPos[1]/s,10);0===a&&(h=this.initPos[0]),0===r&&(u=this.initPos[1]),t.push({elem_id:this.id,type:o,data:"".concat(h,",").concat(u)})}}return t}}]),i}(),o=t((function s(){e(this,s)})); 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e=require("@babel/runtime/helpers/interopRequireDefault")(require("./utils/verifyTicket"));module.exports={_vf:function(){e.default.apply(null,arguments)}}; 
 			}); 
		define("miniprogram_npm/@tencent/aegis-core/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t,n=require("../../../@babel/runtime/helpers/typeof");module.exports=(e={},t=function(t,r){if(!e[t])return require(r);if(!e[t].status){var i=e[t].m;i._exports=i._tempexports;var o=Object.getOwnPropertyDescriptor(i,"exports");o&&o.configurable&&Object.defineProperty(i,"exports",{set:function(e){"object"===n(e)&&e!==i._exports&&(i._exports.__proto__=e.__proto__,Object.keys(e).forEach((function(t){i._exports[t]=e[t]}))),i._tempexports=e},get:function(){return i._tempexports}}),e[t].status=1,e[t].func(e[t].req,i,i.exports)}return e[t].m.exports},function(t,n,r){e[t]={status:0,func:n,req:r,m:{exports:{},_tempexports:{}}}}(1628216536241,(function(e,t,r){var i,o=function(){return{version:0,delay:1e3,onError:!0,repeat:5,random:1,aid:!0,device:!0,pagePerformance:!0,webVitals:!0,speedSample:!0,hostUrl:"https://aegis.qq.com",url:"",whiteListUrl:"",pvUrl:"",speedUrl:"",customTimeUrl:"",performanceUrl:"",webVitalsUrl:"",eventUrl:""}},s=function(e,t){return void 0===t&&(t="https://aegis.qq.com"),e.url=e.url||t+"/collect",e.whiteListUrl=e.whiteListUrl||t+"/collect/whitelist",e.pvUrl=e.pvUrl||t+"/aegis/whitelist",e.speedUrl=e.speedUrl||t+"/speed",e.customTimeUrl=e.customTimeUrl||t+"/speed/custom",e.performanceUrl=e.performanceUrl||t+"/speed/performance",e.webVitalsUrl=e.webVitalsUrl||t+"/speed/webvitals",e.eventUrl=e.eventUrl||t+"/speed/events",e},u=global,c=function(){function e(){var e=this;this.emit=function(t,n){if(e){var r,i=e.EventsList[t];if(null==i?void 0:i.length){i=i.slice();for(var o=0;o<i.length;o++){r=i[o];try{var s=r.callback.apply(e,[n]);if(1===r.type&&e.remove(t,r.callback),!1===s)break}catch(e){throw e}}}return e}},this.EventsList={}}return e.prototype.indexOf=function(e,t){for(var n=0;n<e.length;n++)if(e[n].callback===t)return n;return-1},e.prototype.on=function(e,t,n){if(void 0===n&&(n=0),this){var r=this.EventsList[e];if(r||(this.EventsList[e]=[],r=this.EventsList[e]),-1===this.indexOf(r,t)){var i={name:e,type:n||0,callback:t};return r.push(i),this}return this}},e.prototype.one=function(e,t){this.on(e,t,1)},e.prototype.remove=function(e,t){if(this){var n=this.EventsList[e];if(!n)return null;if(!t){try{delete this.EventsList[e]}catch(e){}return null}if(n.length){var r=this.indexOf(n,t);n.splice(r,1)}return this}},e.prototype.clear=function(){this.EventsList={}},e}(),a=function(e){return(e=Array.isArray(e)?e:[e]).map((function(e,t){return Object.getOwnPropertyNames(e).map((function(n){return f(n)+"["+t+"]="+(void 0===e[n]?"":f(e[n]))})).join("&")})).join("&")+(e.length?"&count="+e.length:"")},f=function(e){try{return encodeURIComponent(decodeURIComponent(e))}catch(t){return e}};!function(e){e[e.number=-1]="number",e.string=""}(i||(i={}));var l,p,g=function(e,t){return"number"==typeof e||"string"==typeof e?e:t?i.string:i.number},h=function(e,t){return"string"==typeof e?e.split("?")[t?1:0]||"":e},m=function(e){return/^https/.test(e)},d=function(e){return"function"==typeof e&&/native code/.test(e.toString())},y=function(){return void 0!==window.performance&&"function"==typeof performance.clearResourceTimings&&"function"==typeof performance.getEntriesByType&&"function"==typeof performance.now},b=["application/octet-stream","application/xhtml+xml","application/xml","application/pdf","application/pkcs12","application/javascript","application/ecmascript","application/vnd.mspowerpoint","application/ogg","text/html","text/css","text/javascript","image","audio","video"],v=function(e){return b.some((function(t){return-1!==e.indexOf(t)}))},O=["ret","retcode","code"],P=function(e,t){var n;try{"string"==typeof e&&(e=JSON.parse(e)),"function"==typeof(null===(n=null==t?void 0:t.ret)||void 0===n?void 0:n.join)&&(O=[].concat(t.ret.map((function(e){return e.toLowerCase()}))));var r=Object.getOwnPropertyNames(e).filter((function(e){return-1!==O.indexOf(e.toLowerCase())}));return r.length?""+e[r[0]]:"unknown"}catch(e){return"unknown"}},R=function(e){if("string"==typeof e)return e;try{return(JSON.stringify(e,(t=[],r=[],function(e,i){if(i instanceof Error)return"Error.message: "+i.message+" \n  Error.stack: "+i.stack;if("object"==n(i)&&null!==i){var o=t.indexOf(i);if(-1!==o)return"[Circular "+r[o]+"]";t.push(i),r.push(e||"root")}return i}),4)||"undefined").replace(/"/gim,"")}catch(e){return"error happen when aegis stringify: \n "+e.message+" \n "+e.stack}var t,r},E=function(){function e(e){this.type="xhr",this.data=e}return e.prototype.sourceURL=function(){return this.data.responseURL},e.prototype.status=function(){return Number(this.data.status)},e.prototype.headers=function(){var e=this.data.getAllResponseHeaders().split("\n"),t={};return e.forEach((function(e){if(e){var n=e.split(": "),r=n[0],i=n[1].trim();t[r]=i}})),t},e}(),x=function(){function e(e,t){this.type="fetch",this.data=e||{},this.data.response=t}return e.prototype.sourceURL=function(){return this.data.url},e.prototype.status=function(){return Number(this.data.status)},e.prototype.headers=function(){var e={};return this.data.headers.forEach((function(t,n){e[n]=t})),e},e}();!function(e){e.INFO_ALL="-1",e.API_RESPONSE="1",e.INFO="2",e.ERROR="4",e.PROMISE_ERROR="8",e.AJAX_ERROR="16",e.SCRIPT_ERROR="32",e.IMAGE_ERROR="64",e.CSS_ERROR="128",e.CONSOLE_ERROR="256",e.MEDIA_ERROR="512",e.RET_ERROR="1024",e.REPORT="2048"}(l||(l={})),function(e){e.LOG="log",e.SPEED="speed",e.PERFORMANCE="performance",e.OFFLINE="offline",e.WHITE_LIST="whiteList",e.VITALS="vitals",e.PV="pv",e.CUSTOM_PV="customPV",e.EVENT="event",e.CUSTOM="custom",e.SDK_ERROR="sdkError"}(p||(p={}));var w=function(e){return function(t,n){if("number"!=typeof e&&(e=1),Math.random()<e)return n(t)}},j=function(e,t){return function(n,r){var i=t.logCreated;if("function"==typeof i){var o=n.filter((function(e){return!1!==i(e)}));return e("beforeWrite",o),r(o)}return e("beforeWrite",n),r(n)}},U=function(e){return e.filter((function(t,n){return!e.find((function(e,r){return n!==r&&t.url===e.url&&200===t.status}))}))},_=function(e,t){var n,r=[],i=e.config;return e.lifeCycle.on("destroy",(function(){r.length=0})),function(e,o){if(r.push(e),t&&r.length>=t)return r=U(r),o(r.splice(0,r.length)),void(n&&clearTimeout(n));n&&clearTimeout(n),n=setTimeout((function(){n=null,(r=U(r)).length>0&&o(r.splice(0,r.length))}),i.delay)}},T=function(e,t){return Array.isArray(e)?t(e.map((function(e){return{msg:"string"==typeof e.msg?e.msg:[].concat(e.msg).map(R).join(" "),level:e.level,trace:e.trace}}))):t({msg:"string"==typeof e.msg?e.msg:R(e.msg),level:e.level,trace:e.trace})},C=!0,L=function(e){e.level===l.INFO_ALL&&(e.level=l.INFO)},S=function(e){var t,n=!1,r=!1,i=!1,o=[];e.lifeCycle.on("onConfigChange",(function(){t&&clearTimeout(t),t=setTimeout((function(){if(!i&&e.config){i=!0,r=!1;var t=e.config,s=t.pvUrl,u=void 0===s?"":s,c=t.whiteListUrl,a=void 0===c?"":c;e.send({url:C?u:a,type:C?p.PV:p.WHITE_LIST},(function(t){r=!0;try{var i=t.data?t.data:JSON.parse(t);0===i.retcode&&(n=i.result.is_in_white_list,e.isWhiteList=n),e.isWhiteList&&o.length?A(e)(o.splice(0),(function(){})):!e.isWhiteList&&o.length&&(o.length=0);var s=e.config.onWhitelist;"function"==typeof s&&s(n)}catch(e){}}),(function(){r=!0})),C=!1,i=!1}}),e.config.uin?50:500)})),e.lifeCycle.on("destroy",(function(){o.length=0}));var s=!1;return function(e,t){if(!s&&e.some((function(e){return e.level===l.ERROR}))&&(s=!0),n||s)t(e.concat(o.splice(0)).map((function(e){return L(e),e})));else{var i=e.filter((function(e){return L(e),e.level!==l.INFO&&e.level!==l.API_RESPONSE||(r||(o.push(e),o.length>=200&&(o.length=200)),!1)}));i.length&&t(i)}}},I=function(e){var t={};return function(n,r){if(e.speedSample)if(Array.isArray(n)){var i=n.filter((function(e){var n=!t[e.url]||-1===t[e.url].indexOf(e.status);return t[e.url]=(t[e.url]||[]).concat(e.status),n}));i.length&&r(i)}else t[n.url]&&-1!==t[n.url].indexOf(n.status)||(t[n.url]=(t[n.url]||[]).concat(n.status),r(n));else r(n)}},N=function(e){var t={};return function(n,r){var i="number"==typeof e.repeat?e.repeat:5;if(0===i)return r(n);r(n.filter((function(e){return e.level!==l.ERROR&&e.level!==l.PROMISE_ERROR&&e.level!==l.AJAX_ERROR&&e.level!==l.SCRIPT_ERROR&&e.level!==l.IMAGE_ERROR&&e.level!==l.CSS_ERROR&&e.level!==l.MEDIA_ERROR||(t[e.msg]=t[e.msg]||0,t[e.msg]+=1,!(t[e.msg]>i))})))}},A=function(e){return function(t,n){e.send({url:e.config.url||"",data:a(t),method:"post",contentType:"application/x-www-form-urlencoded",type:p.LOG},(function(){var r=e.config.onReport;"function"==typeof r&&t.forEach((function(e){r(e)})),"function"==typeof n&&n([])}))}},M=function(){},k=function(e){if(!e||!e.reduce||!e.length)throw new TypeError("createPipeline need at least one function param");return 1===e.length?function(t,n){e[0](t,n||M)}:e.reduce((function(e,t){return function(n,r){return void 0===r&&(r=M),e(n,(function(e){return null==t?void 0:t(e,r)}))}}))},V=function(e,t){Object.getOwnPropertyNames(e).forEach((function(n){"function"==typeof e[n]&&"constructor"!==n&&(t?t[n]=function(){}:e[n]=function(){})}))},D=function(){function e(t){var n=this;this.config={version:0,delay:1e3,onError:!0,repeat:5,random:1,aid:!0,device:!0,pagePerformance:!0,webVitals:!0,speedSample:!0,hostUrl:"https://aegis.qq.com",url:"",whiteListUrl:"",pvUrl:"",speedUrl:"",customTimeUrl:"",performanceUrl:"",webVitalsUrl:"",eventUrl:""},this.isWhiteList=!1,this.lifeCycle=new c,this.bean={},this.normalLogPipeline=k([_(this,5),T,N(this.config),j(this.lifeCycle.emit,this.config),S(this),function(e,t){var r=JSON.parse(JSON.stringify(e));n.lifeCycle.emit("beforeReport",r);var i=n.config.beforeReport;if("function"==typeof i&&(e=e.filter((function(e){return!1!==i(e)}))),e.length)return t(e)},A(this)]),this.eventPipeline=k([_(this,5),function(e){n.send({url:n.config.eventUrl+"?"+e.map((function(e,t){var r=encodeURIComponent(e.ext1||n.config.ext1||""),i=encodeURIComponent(e.ext2||n.config.ext2||""),o=encodeURIComponent(e.ext3||n.config.ext3||"");return"event["+t+"]="+encodeURIComponent(e.name)+"&ext1["+t+"]="+r+"&ext2["+t+"]="+i+"&ext3["+t+"]="+o})).join("&"),type:p.EVENT})}]),this.timeMap={},this.customTimePipeline=k([_(this,10),function(e){n.send({url:n.config.customTimeUrl+"?payload="+encodeURIComponent(JSON.stringify({custom:e})),type:p.CUSTOM})}]),this.config=s(this.config,t.hostUrl),e.instances.push(this)}return e.prototype.init=function(t){this.setConfig(t);for(var n=0;n<e.installedPlugins.length;n++)try{e.installedPlugins[n].patch(this)}catch(e){this.sendSDKError(e)}this.lifeCycle.emit("onInited")},e.prototype.setConfig=function(e){Object.assign(this.config,e);var t=this.config,n=t.id,r=t.uin,i=t.version,o=t.ext1,s=t.ext2,u=t.ext3,c=t.aid,a=this.bean.id!==n||this.bean.uin!==r||this.bean.aid!==c;return this.bean.id=n||"",this.bean.uin=r||"",this.bean.version=i||"1.34.8",this.bean.aid=c||"",o&&(this.bean.ext1=o),s&&(this.bean.ext2=s),u&&(this.bean.ext3=u),a&&this.lifeCycle.emit("onConfigChange",this.config),this.config},e.use=function(t){-1===e.installedPlugins.indexOf(t)&&t.aegisPlugin&&e.installedPlugins.push(t)},e.unuse=function(t){var n=e.installedPlugins.indexOf(t);-1!==n&&e.installedPlugins.splice(n,1)},e.prototype.info=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:l.INFO})},e.prototype.infoAll=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:l.INFO_ALL})},e.prototype.report=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:l.REPORT})},e.prototype.error=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:l.ERROR})},e.prototype.speedLogPipeline=function(e){throw new Error('You need to override "speedLogPipeline" method')},e.prototype.reportPv=function(e){var t=this;if(e){console.warn("reportPv is deprecated, please use reportEvent");var n=""+Object.getOwnPropertyNames(this.bean).filter((function(e){return"id"!==e})).map((function(e){return e+"="+t.bean[e]})).join("&");this.send({url:this.config.url+"/"+e+"?"+n,addBean:!1,type:p.CUSTOM_PV})}},e.prototype.reportEvent=function(e){if(e){var t="string"==typeof e?{name:e,ext1:this.config.ext1||"",ext2:this.config.ext2||"",ext3:this.config.ext3||""}:e;t.name?this.eventPipeline(t):console.warn("reportEvent params error")}},e.prototype.reportTime=function(e,t){if("object"==n(e))return this.reportT(e);"string"==typeof e?"number"==typeof t?t<0||t>6e4?console.warn("reportTime: duration must between 0 and 60000"):this.submitCustomTime(e,t):console.warn("reportTime: second param must be number"):console.warn("reportTime: first param must be a string")},e.prototype.reportT=function(e){var t=e.name,n=e.duration,r=e.ext1,i=void 0===r?"":r,o=e.ext2,s=void 0===o?"":o,u=e.ext3,c=void 0===u?"":u,a=e.from,f=void 0===a?"":a;if("string"==typeof t&&"number"==typeof n&&"string"==typeof i&&"string"==typeof s&&"string"==typeof c){if(!(n<0||n>6e4))return this.submitCustomTime(t,n,i,s,c,f);console.warn("reportTime: duration must between 0 and 60000")}else console.warn("reportTime: params error")},e.prototype.time=function(e){"string"==typeof e?this.timeMap[e]?console.warn("Timer "+e+" already exists"):this.timeMap[e]=Date.now():console.warn("time: first param must be a string")},e.prototype.timeEnd=function(e){"string"==typeof e?this.timeMap[e]?(this.submitCustomTime(e,Date.now()-this.timeMap[e]),delete this.timeMap[e]):console.warn("Timer "+e+" does not exist"):console.warn("timeEnd: first param must be a string")},e.prototype.submitCustomTime=function(e,t,n,r,i,o){this.customTimePipeline({name:e,duration:t,ext1:n||this.config.ext1,ext2:r||this.config.ext2,ext3:i||this.config.ext3,from:o||void 0})},e.prototype.extendBean=function(e,t){this.bean[e]=t},e.prototype.send=function(e,t,n){throw new Error('You need to override "send" method')},e.prototype.sendSDKError=function(e){this.send({url:this.config.url+"?id=1085&msg[0]="+encodeURIComponent(R(e))+"&level[0]=2&from="+this.config.id+"&count=1&version="+this.config.id+"(1.34.8)",addBean:!1,method:"get",type:p.SDK_ERROR})},e.prototype.destroy=function(t){void 0===t&&(t=!1);var n,r,i=e.instances.indexOf(this);-1!==i&&e.instances.splice(i,1);for(var o=e.installedPlugins.length-1;o>=0;o--)try{var s=e.installedPlugins[o];s.unpatch(this),0===s.countInstance()&&(s.uninstall(),e.unuse(s),s=null)}catch(e){this.sendSDKError(e)}if(this.lifeCycle.emit("destroy"),this.lifeCycle.clear(),t)n=this,r=Object.getOwnPropertyDescriptors(n),Object.keys(r).forEach((function(e){r[e].writable&&(n[e]=null)})),Object.setPrototypeOf(this,null);else{var u=this;do{u.constructor!==Object&&V(u,this)}while(u=Object.getPrototypeOf(u));if(0===e.instances.length){var c=Object.getPrototypeOf(this).constructor;V(c),V(e)}}},e.instances=[],e.LOG_TYPE=l,e.installedPlugins=[],e}(),q=function(){function e(e){this.aegisPlugin=!0,this.name="",this.instances=[],this.inited=!1,e.$walk=this.walk.bind(this),e.$getConfig=this.getConfig.bind(this),this.option=e,this.name=e.name}return e.prototype.patch=function(e){this.canUse(e)&&this.exist(e)&&(this.instances.push(e),this.triggerInit(e),this.triggerOnNewAegis(e))},e.prototype.unpatch=function(e){var t=this.instances.indexOf(e);-1!==t&&this.instances.splice(t,1)},e.prototype.countInstance=function(){return this.instances.length},e.prototype.uninstall=function(){var e,t;null===(t=null===(e=this.option)||void 0===e?void 0:e.destroy)||void 0===t||t.apply(this)},e.prototype.walk=function(e){var t=this;this.instances.forEach((function(n){var r=t.canUse(n);r&&e(n,r)}))},e.prototype.canUse=function(e){var t=this.getConfig(e);return!(!t||"object"!=n(t))||!!t},e.prototype.getConfig=function(e){var t;return null===(t=e.config)||void 0===t?void 0:t[this.name]},e.prototype.exist=function(e){return-1===this.instances.indexOf(e)},e.prototype.triggerInit=function(e){var t,n;this.inited||(this.inited=!0,null===(n=null===(t=this.option)||void 0===t?void 0:t.init)||void 0===n||n.call(this.option,this.getConfig(e)))},e.prototype.triggerOnNewAegis=function(e){var t,n;null===(n=null===(t=this.option)||void 0===t?void 0:t.onNewAegis)||void 0===n||n.call(this.option,e,this.getConfig(e))},e}();r.__esModule||Object.defineProperty(r,"__esModule",{value:!0}),r.default=D,r.__esModule||Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"EventEmitter",{enumerable:!0,configurable:!0,get:function(){return c}}),Object.defineProperty(r,"LOG_TYPE",{enumerable:!0,configurable:!0,get:function(){return l}}),Object.defineProperty(r,"PayloadFetch",{enumerable:!0,configurable:!0,get:function(){return x}}),Object.defineProperty(r,"PayloadXHR",{enumerable:!0,configurable:!0,get:function(){return E}}),Object.defineProperty(r,"Plugin",{enumerable:!0,configurable:!0,get:function(){return q}}),Object.defineProperty(r,"ReportDefaultVal",{enumerable:!0,configurable:!0,get:function(){return i}}),Object.defineProperty(r,"SEND_TYPE",{enumerable:!0,configurable:!0,get:function(){return p}}),Object.defineProperty(r,"buildLogParam",{enumerable:!0,configurable:!0,get:function(){return a}}),Object.defineProperty(r,"canUseResourceTiming",{enumerable:!0,configurable:!0,get:function(){return y}}),Object.defineProperty(r,"createErrorLogLimitPipe",{enumerable:!0,configurable:!0,get:function(){return N}}),Object.defineProperty(r,"createPipeline",{enumerable:!0,configurable:!0,get:function(){return k}}),Object.defineProperty(r,"createRandomSamplePipe",{enumerable:!0,configurable:!0,get:function(){return w}}),Object.defineProperty(r,"createSpeedRepeatLimitPipe",{enumerable:!0,configurable:!0,get:function(){return I}}),Object.defineProperty(r,"createThrottlePipe",{enumerable:!0,configurable:!0,get:function(){return _}}),Object.defineProperty(r,"createWhitelistPipe",{enumerable:!0,configurable:!0,get:function(){return S}}),Object.defineProperty(r,"createWriteReportPipe",{enumerable:!0,configurable:!0,get:function(){return j}}),Object.defineProperty(r,"encodeOnce",{enumerable:!0,configurable:!0,get:function(){return f}}),Object.defineProperty(r,"formatNormalLogPipe",{enumerable:!0,configurable:!0,get:function(){return T}}),Object.defineProperty(r,"formatUrl",{enumerable:!0,configurable:!0,get:function(){return h}}),Object.defineProperty(r,"getDefaultConfig",{enumerable:!0,configurable:!0,get:function(){return o}}),Object.defineProperty(r,"getReportVal",{enumerable:!0,configurable:!0,get:function(){return g}}),Object.defineProperty(r,"globalAny",{enumerable:!0,configurable:!0,get:function(){return u}}),Object.defineProperty(r,"isNative",{enumerable:!0,configurable:!0,get:function(){return d}}),Object.defineProperty(r,"isRequestAsset",{enumerable:!0,configurable:!0,get:function(){return v}}),Object.defineProperty(r,"reportPipe",{enumerable:!0,configurable:!0,get:function(){return A}}),Object.defineProperty(r,"setConfigUrl",{enumerable:!0,configurable:!0,get:function(){return s}}),Object.defineProperty(r,"stringifyPlus",{enumerable:!0,configurable:!0,get:function(){return R}}),Object.defineProperty(r,"tryToGetRetCode",{enumerable:!0,configurable:!0,get:function(){return P}}),Object.defineProperty(r,"urlIsHttps",{enumerable:!0,configurable:!0,get:function(){return m}})}),(function(e){return t({}[e],e)})),t(1628216536241)); 
 			}); 
		define("miniprogram_npm/@tencent/aegis-mp-sdk/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var e,t,n=require("../../../@babel/runtime/helpers/typeof");module.exports=(e={},t=function(t,i){if(!e[t])return require(i);if(!e[t].status){var o=e[t].m;o._exports=o._tempexports;var r=Object.getOwnPropertyDescriptor(o,"exports");r&&r.configurable&&Object.defineProperty(o,"exports",{set:function(e){"object"===n(e)&&e!==o._exports&&(o._exports.__proto__=e.__proto__,Object.keys(e).forEach((function(t){o._exports[t]=e[t]}))),o._tempexports=e},get:function(){return o._tempexports}}),e[t].status=1,e[t].func(e[t].req,o,o.exports)}return e[t].m.exports},function(t,n,i){e[t]={status:0,func:n,req:i,m:{exports:{},_tempexports:{}}}}(1628216536242,(function(e,t,i){!function(e,o){"object"==n(i)&&void 0!==t?t.exports=o():"function"==typeof define&&define.amd?define(o):(e="undefined"!=typeof globalThis?globalThis:e||self).Aegis=o()}(this,(function(){var e=function(t,n){return(e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])})(t,n)},t=function(){return(t=Object.assign||function(e){for(var t,n=1,i=arguments.length;n<i;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},i=(r.prototype.indexOf=function(e,t){for(var n=0;n<e.length;n++)if(e[n].callback===t)return n;return-1},r.prototype.on=function(e,t,n){if(void 0===n&&(n=0),this){var i=this.EventsList[e];return i||(this.EventsList[e]=[],i=this.EventsList[e]),-1!==this.indexOf(i,t)||i.push({name:e,type:n||0,callback:t}),this}},r.prototype.one=function(e,t){this.on(e,t,1)},r.prototype.remove=function(e,t){if(this){var n=this.EventsList[e];if(!n)return null;if(t)return n.length&&(t=this.indexOf(n,t),n.splice(t,1)),this;try{delete this.EventsList[e]}catch(e){}return null}},r.prototype.clear=function(){this.EventsList={}},r),o=function(e){try{return encodeURIComponent(decodeURIComponent(e))}catch(t){return e}};function r(){var e=this;this.emit=function(t,n){if(e){var i;if(null!=(o=e.EventsList[t])&&o.length)for(var o=o.slice(),r=0;r<o.length;r++){i=o[r];try{var s=i.callback.apply(e,[n]);if(1===i.type&&e.remove(t,i.callback),!1===s)break}catch(t){throw t}}return e}},this.EventsList={}}function s(e,t){return"string"==typeof e?e.split("?")[t?1:0]||"":e}function a(e){if("string"==typeof e)return e;try{return(JSON.stringify(e,(t=[],i=[],function(e,o){if(o instanceof Error)return"Error.message: "+o.message+" \n  Error.stack: "+o.stack;if("object"==n(o)&&null!==o){var r=t.indexOf(o);if(-1!==r)return"[Circular "+i[r]+"]";t.push(o),i.push(e||"root")}return o}),4)||"undefined").replace(/"/gim,"")}catch(e){return"error happen when aegis stringify: \n "+e.message+" \n "+e.stack}var t,i}(F={})[F.number=-1]="number",F.string="";var c,u,l=["ret","retcode","code"];function f(e){return e.filter((function(t,n){return!e.find((function(e,i){return n!==i&&t.url===e.url&&200===t.status}))}))}function p(e){e.level===c.INFO_ALL&&(e.level=c.INFO)}function h(){}function d(e,t){Object.getOwnPropertyNames(e).forEach((function(n){"function"==typeof e[n]&&"constructor"!==n&&(t?t[n]=function(){}:e[n]=function(){})}))}function g(){try{var e=getCurrentPages();return(e[e.length-1]||{}).route||""}catch(e){return""}}(M=c=c||{}).INFO_ALL="-1",M.API_RESPONSE="1",M.INFO="2",M.ERROR="4",M.PROMISE_ERROR="8",M.AJAX_ERROR="16",M.SCRIPT_ERROR="32",M.IMAGE_ERROR="64",M.CSS_ERROR="128",M.CONSOLE_ERROR="256",M.MEDIA_ERROR="512",M.RET_ERROR="1024",M.REPORT="2048",(W=u=u||{}).LOG="log",W.SPEED="speed",W.PERFORMANCE="performance",W.OFFLINE="offline",W.WHITE_LIST="whiteList",W.VITALS="vitals",W.PV="pv",W.CUSTOM_PV="customPV",W.EVENT="event",W.CUSTOM="custom",W.SDK_ERROR="sdkError";var m=function(e,t){return function(n,i){var o=t.logCreated;return"function"!=typeof o?(e("beforeWrite",n),i(n)):(n=n.filter((function(e){return!1!==o(e)})),e("beforeWrite",n),i(n))}},v=function(e,t){var n,i=[],o=e.config;return e.lifeCycle.on("destroy",(function(){i.length=0})),function(e,r){if(i.push(e),t&&i.length>=t)return i=f(i),r(i.splice(0,i.length)),void(n&&clearTimeout(n));n&&clearTimeout(n),n=setTimeout((function(){n=null,0<(i=f(i)).length&&r(i.splice(0,i.length))}),o.delay)}},y=function(e,t){return Array.isArray(e)?t(e.map((function(e){return{msg:"string"==typeof e.msg?e.msg:[].concat(e.msg).map(a).join(" "),level:e.level,trace:e.trace}}))):t({msg:"string"==typeof e.msg?e.msg:a(e.msg),level:e.level,trace:e.trace})},O=!0,b=function(e){var t,n=!1,i=!1,o=!1,r=[];e.lifeCycle.on("onConfigChange",(function(){t&&clearTimeout(t),t=setTimeout((function(){var t,s;!o&&e.config&&(i=!(o=!0),t=(s=e.config).pvUrl,s=s.whiteListUrl,e.send({url:O?void 0===t?"":t:void 0===s?"":s,type:O?u.PV:u.WHITE_LIST},(function(t){i=!0;try{var o=t.data||JSON.parse(t);0===o.retcode&&(n=o.result.is_in_white_list,e.isWhiteList=n),e.isWhiteList&&r.length?x(e)(r.splice(0),(function(){})):!e.isWhiteList&&r.length&&(r.length=0);var s=e.config.onWhitelist;"function"==typeof s&&s(n)}catch(t){}}),(function(){i=!0})),o=O=!1)}),e.config.uin?50:500)})),e.lifeCycle.on("destroy",(function(){r.length=0}));var s=!1;return function(e,t){!s&&e.some((function(e){return e.level===c.ERROR}))&&(s=!0),n||s?t(e.concat(r.splice(0)).map((function(e){return p(e),e}))):(e=e.filter((function(e){return p(e),e.level!==c.INFO&&e.level!==c.API_RESPONSE||(i||(r.push(e),200<=r.length&&(r.length=200)),!1)}))).length&&t(e)}},w=function(e){var t={};return function(n,i){var o;e.speedSample?Array.isArray(n)?(o=n.filter((function(e){var n=!t[e.url]||-1===t[e.url].indexOf(e.status);return t[e.url]=(t[e.url]||[]).concat(e.status),n}))).length&&i(o):t[n.url]&&-1!==t[n.url].indexOf(n.status)||(t[n.url]=(t[n.url]||[]).concat(n.status),i(n)):i(n)}},R=function(e){var t={};return function(n,i){var o="number"==typeof e.repeat?e.repeat:5;if(0===o)return i(n);i(n.filter((function(e){return e.level!==c.ERROR&&e.level!==c.PROMISE_ERROR&&e.level!==c.AJAX_ERROR&&e.level!==c.SCRIPT_ERROR&&e.level!==c.IMAGE_ERROR&&e.level!==c.CSS_ERROR&&e.level!==c.MEDIA_ERROR||(t[e.msg]=t[e.msg]||0,t[e.msg]+=1,!(t[e.msg]>o))})))}},x=function(e){return function(t,n){var i;e.send({url:e.config.url||"",data:(i=t,(i=Array.isArray(i)?i:[i]).map((function(e,t){return Object.getOwnPropertyNames(e).map((function(n){return o(n)+"["+t+"]="+(void 0===e[n]?"":o(e[n]))})).join("&")})).join("&")+(i.length?"&count="+i.length:"")),method:"post",contentType:"application/x-www-form-urlencoded",type:u.LOG},(function(){var i=e.config.onReport;"function"==typeof i&&t.forEach((function(e){i(e)})),"function"==typeof n&&n([])}))}},P=function(e){if(!e||!e.reduce||!e.length)throw new TypeError("createPipeline need at least one function param");return 1===e.length?function(t,n){e[0](t,n||h)}:e.reduce((function(e,t){return function(n,i){return void 0===i&&(i=h),e(n,(function(e){return null==t?void 0:t(e,i)}))}}))},E=(T.prototype.init=function(e){this.setConfig(e);for(var t=0;t<T.installedPlugins.length;t++)try{T.installedPlugins[t].patch(this)}catch(e){this.sendSDKError(e)}this.lifeCycle.emit("onInited")},T.prototype.setConfig=function(e){Object.assign(this.config,e);var t=(a=this.config).id,n=a.uin,i=a.version,o=a.ext1,r=a.ext2,s=a.ext3,a=(e=a.aid,this.bean.id!==t||this.bean.uin!==n||this.bean.aid!==e);return this.bean.id=t||"",this.bean.uin=n||"",this.bean.version=i||"1.34.8",this.bean.aid=e||"",o&&(this.bean.ext1=o),r&&(this.bean.ext2=r),s&&(this.bean.ext3=s),a&&this.lifeCycle.emit("onConfigChange",this.config),this.config},T.use=function(e){-1===T.installedPlugins.indexOf(e)&&e.aegisPlugin&&T.installedPlugins.push(e)},T.unuse=function(e){-1!==(e=T.installedPlugins.indexOf(e))&&T.installedPlugins.splice(e,1)},T.prototype.info=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:c.INFO})},T.prototype.infoAll=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:c.INFO_ALL})},T.prototype.report=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:c.REPORT})},T.prototype.error=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this.normalLogPipeline({msg:e,level:c.ERROR})},T.prototype.speedLogPipeline=function(e){throw new Error('You need to override "speedLogPipeline" method')},T.prototype.reportPv=function(e){var t,n=this;e&&(console.warn("reportPv is deprecated, please use reportEvent"),t=""+Object.getOwnPropertyNames(this.bean).filter((function(e){return"id"!==e})).map((function(e){return e+"="+n.bean[e]})).join("&"),this.send({url:this.config.url+"/"+e+"?"+t,addBean:!1,type:u.CUSTOM_PV}))},T.prototype.reportEvent=function(e){e&&((e="string"==typeof e?{name:e,ext1:this.config.ext1||"",ext2:this.config.ext2||"",ext3:this.config.ext3||""}:e).name?this.eventPipeline(e):console.warn("reportEvent params error"))},T.prototype.reportTime=function(e,t){if("object"==n(e))return this.reportT(e);"string"==typeof e?"number"==typeof t?t<0||6e4<t?console.warn("reportTime: duration must between 0 and 60000"):this.submitCustomTime(e,t):console.warn("reportTime: second param must be number"):console.warn("reportTime: first param must be a string")},T.prototype.reportT=function(e){var t=e.name,n=e.duration,i=void 0===(o=e.ext1)?"":o,o=void 0===(r=e.ext2)?"":r,r=void 0===(r=e.ext3)?"":r;if(e=e.from,"string"==typeof t&&"number"==typeof n&&"string"==typeof i&&"string"==typeof o&&"string"==typeof r){if(!(n<0||6e4<n))return this.submitCustomTime(t,n,i,o,r,void 0===e?"":e);console.warn("reportTime: duration must between 0 and 60000")}else console.warn("reportTime: params error")},T.prototype.time=function(e){"string"==typeof e?this.timeMap[e]?console.warn("Timer "+e+" already exists"):this.timeMap[e]=Date.now():console.warn("time: first param must be a string")},T.prototype.timeEnd=function(e){"string"==typeof e?this.timeMap[e]?(this.submitCustomTime(e,Date.now()-this.timeMap[e]),delete this.timeMap[e]):console.warn("Timer "+e+" does not exist"):console.warn("timeEnd: first param must be a string")},T.prototype.submitCustomTime=function(e,t,n,i,o,r){this.customTimePipeline({name:e,duration:t,ext1:n||this.config.ext1,ext2:i||this.config.ext2,ext3:o||this.config.ext3,from:r||void 0})},T.prototype.extendBean=function(e,t){this.bean[e]=t},T.prototype.send=function(e,t,n){throw new Error('You need to override "send" method')},T.prototype.sendSDKError=function(e){this.send({url:this.config.url+"?id=1085&msg[0]="+encodeURIComponent(a(e))+"&level[0]=2&from="+this.config.id+"&count=1&version="+this.config.id+"(1.34.8)",addBean:!1,method:"get",type:u.SDK_ERROR})},T.prototype.destroy=function(e){void 0===e&&(e=!1);var t,n,i=T.instances.indexOf(this);-1!==i&&T.instances.splice(i,1);for(var o=T.installedPlugins.length-1;0<=o;o--)try{var r=T.installedPlugins[o];r.unpatch(this),0===r.countInstance()&&(r.uninstall(),T.unuse(r),r=null)}catch(e){this.sendSDKError(e)}if(this.lifeCycle.emit("destroy"),this.lifeCycle.clear(),e)t=this,n=Object.getOwnPropertyDescriptors(t),Object.keys(n).forEach((function(e){n[e].writable&&(t[e]=null)})),Object.setPrototypeOf(this,null);else{for(var s=this;s.constructor!==Object&&d(s,this),s=Object.getPrototypeOf(s););0===T.instances.length&&(d(e=Object.getPrototypeOf(this).constructor),d(T))}},T.instances=[],T.LOG_TYPE=c,T.installedPlugins=[],T),S=(C.prototype.patch=function(e){this.canUse(e)&&this.exist(e)&&(this.instances.push(e),this.triggerInit(e),this.triggerOnNewAegis(e))},C.prototype.unpatch=function(e){-1!==(e=this.instances.indexOf(e))&&this.instances.splice(e,1)},C.prototype.countInstance=function(){return this.instances.length},C.prototype.uninstall=function(){var e;null===(e=null===(e=this.option)||void 0===e?void 0:e.destroy)||void 0===e||e.apply(this)},C.prototype.walk=function(e){var t=this;this.instances.forEach((function(n){var i=t.canUse(n);i&&e(n,i)}))},C.prototype.canUse=function(e){return!(!(e=this.getConfig(e))||"object"!=n(e))||!!e},C.prototype.getConfig=function(e){return null===(e=e.config)||void 0===e?void 0:e[this.name]},C.prototype.exist=function(e){return-1===this.instances.indexOf(e)},C.prototype.triggerInit=function(e){var t;this.inited||(this.inited=!0,null===(t=null===(t=this.option)||void 0===t?void 0:t.init)||void 0===t||t.call(this.option,this.getConfig(e)))},C.prototype.triggerOnNewAegis=function(e){var t;null===(t=null===(t=this.option)||void 0===t?void 0:t.onNewAegis)||void 0===t||t.call(this.option,e,this.getConfig(e))},C),L=function(e,n){var i={fetch:[],static:[]},o={};return Array.isArray(e)?e.forEach((function(e){i[e.type].push(e)})):i[e.type].push(e),o.payload=JSON.stringify(t({duration:i},n)),o};function C(e){this.aegisPlugin=!0,this.name="",this.instances=[],this.inited=!1,e.$walk=this.walk.bind(this),e.$getConfig=this.getConfig.bind(this),this.option=e,this.name=e.name}function T(e){var t,n=this;this.config={version:0,delay:1e3,onError:!0,repeat:5,random:1,aid:!0,device:!0,pagePerformance:!0,webVitals:!0,speedSample:!0,hostUrl:"https://aegis.qq.com",url:"",whiteListUrl:"",pvUrl:"",speedUrl:"",customTimeUrl:"",performanceUrl:"",webVitalsUrl:"",eventUrl:""},this.isWhiteList=!1,this.lifeCycle=new i,this.bean={},this.normalLogPipeline=P([v(this,5),y,R(this.config),m(this.lifeCycle.emit,this.config),b(this),function(e,t){var i=JSON.parse(JSON.stringify(e));n.lifeCycle.emit("beforeReport",i);var o=n.config.beforeReport;if((e="function"==typeof o?e.filter((function(e){return!1!==o(e)})):e).length)return t(e)},x(this)]),this.eventPipeline=P([v(this,5),function(e){n.send({url:n.config.eventUrl+"?"+e.map((function(e,t){var i=encodeURIComponent(e.ext1||n.config.ext1||""),o=encodeURIComponent(e.ext2||n.config.ext2||""),r=encodeURIComponent(e.ext3||n.config.ext3||"");return"event["+t+"]="+encodeURIComponent(e.name)+"&ext1["+t+"]="+i+"&ext2["+t+"]="+o+"&ext3["+t+"]="+r})).join("&"),type:u.EVENT})}]),this.timeMap={},this.customTimePipeline=P([v(this,10),function(e){n.send({url:n.config.customTimeUrl+"?payload="+encodeURIComponent(JSON.stringify({custom:e})),type:u.CUSTOM})}]),this.config=(t=this.config,void 0===(e=e.hostUrl)&&(e="https://aegis.qq.com"),t.url=t.url||e+"/collect",t.whiteListUrl=t.whiteListUrl||e+"/collect/whitelist",t.pvUrl=t.pvUrl||e+"/aegis/whitelist",t.speedUrl=t.speedUrl||e+"/speed",t.customTimeUrl=t.customTimeUrl||e+"/speed/custom",t.performanceUrl=t.performanceUrl||e+"/speed/performance",t.webVitalsUrl=t.webVitalsUrl||e+"/speed/webvitals",t.eventUrl=t.eventUrl||e+"/speed/events",t),T.instances.push(this)}function _(e){return J.forEach((function(t){var n;try{null===(n=t.onStart)||void 0===n||n.call(t,e)}catch(t){}})),V(t(t({},e),{success:function(t){var n;J.forEach((function(n){var i;try{null===(i=n.success)||void 0===i||i.call(n,t,e)}catch(n){}})),null===(n=e.success)||void 0===n||n.call(e,t)},fail:function(t){var n;J.forEach((function(n){var i;try{null===(i=n.fail)||void 0===i||i.call(n,t,e)}catch(n){}})),null===(n=e.fail)||void 0===n||n.call(e,t)},complete:function(t){var n;J.forEach((function(n){var i;try{null===(i=n.complete)||void 0===i||i.call(n,t,e)}catch(n){}})),null===(n=e.complete)||void 0===n||n.call(e,t)}}))}function A(e){$||function(){try{Object.defineProperty(B,"request",{get:function(){return _}})}catch(e){console.warn("无法重定义`request`，无法进行CGI测速，错误详情：",e)}finally{$=!0}}(),J.push(e)}Object.assign||Object.defineProperty(Object,"assign",{enumerable:!1,configurable:!0,writable:!0,value:function(e){if(null==e)throw new TypeError("Cannot convert first argument to object");for(var t=Object(e),n=1;n<arguments.length;n++)if(null!=(i=arguments[n]))for(var i=Object(i),o=Object.keys(Object(i)),r=0,s=o.length;r<s;r++){var a=o[r],c=Object.getOwnPropertyDescriptor(i,a);null!=c&&c.enumerable&&(t[a]=i[a])}return t}});var U,j,I=wx||qq,N=function(e){return function(e){if("1.1.1"===e)return 1;for(var t=e.split("."),n="1.1.1".split("."),i=Math.max(t.length,n.length),o=0;o<i;o++){var r=~~t[o],s=~~n[o];if(r<s)return;if(s<r)return 1}}(I.getSystemInfoSync().SDKVersion)&&I.canIUse?I.canIUse(e):!!I[e]},q=new S({name:"offlineLog",onNewAegis:function(e,t){if(I.getFileSystemManager)try{var n=e.config,i=n.id,o=void 0===i?"":i,r=n.uin,s=void 0===r?0:r,a=n.url,c=void 0===a?"":a,u=n.offlineLogLimit,l=new k({limit:u});e.lifeCycle.on("beforeWrite",(function(t){l.save2Offline(t=void 0===t?[]:t,e.config)})),l.ready((function(t){var n=(e.bean||{}).aid,i=void 0===n?"":n;!t&&o&&(s||i)&&e.send({url:c+"/offlineAuto"},(function(n){var r;n&&n.data&&(r=(n.data.toString().match(/window\._badjsOfflineAuto\('(.*)'\)/)||[])[1])&&(t||l.getLogs({id:o,uin:s},(function(t,n){t?console.error(t):e.send({url:c+"/offlineLog",data:{logs:n,secretKey:r,id:o,uin:s,aid:i},method:"post"},(function(){l.clearLogs()}))})))}))}))}catch(e){console.error(e)}else console.warn("[aegis-mp-sdk]unsupport getFileSystemManager offline log not work!")}}),k=(X.prototype.getLogs=function(e,t){var n=this.fileSystem,i=this.filePath;n.readFile({filePath:i,encoding:"utf8",fail:function(e){console.error(e)},success:function(e){e=(void 0===(e=e.data)?"":e).toString().split("\n").filter((function(e){return e})).map((function(e){return JSON.parse(e)})),t(null,e)}})},X.prototype.checkLimit=function(e,t){void 0===t&&(t=function(){});var n=this.fileSystem,i=this.filePath,o=this.limitSize;n.readFile({filePath:i,encoding:"utf8",success:function(r){if((r=(r=void 0===(r=r.data)?"":r).toString()+e).length>o){for(var s=r.split("\n"),a="",c=s.length-1;0<=c&&!(s[c]&&(a=s[c]+"\n"+a).length>o);c--);n.writeFile({filePath:i,data:a,success:t})}else n.appendFile({data:e,filePath:i,encoding:"utf8",success:t,fail:function(e){console.error(e)}})}})},X),D=I.request,F=(e(j=K,G=U=E),j.prototype=null===G?Object.create(G):(Q.prototype=G.prototype,new Q),Object.defineProperty(K.prototype,"getBean",{get:function(){var e=this;return Object.getOwnPropertyNames(this.bean).map((function(t){return t+"="+e.bean[t]})).join("&")+"&from="+encodeURIComponent(g())},enumerable:!1,configurable:!0}),K.prototype.initOfflineLog=function(){K.use(q)},K.prototype.uploadLogs=function(e,t){this.lifeCycle.emit("uploadLogs",e=void 0===e?{}:e,t=void 0===t?{}:t)},K.prototype.reportPv=function(e){var t,n=this;e&&(t=Object.getOwnPropertyNames(this.bean).filter((function(e){return"id"!==e})).map((function(e){return e+"="+n.bean[e]})).join("&")+"&from="+encodeURIComponent(g()),this.send({url:this.config.url+"/"+e+"?"+t,addBean:!1},(function(){}),(function(){})))},K.__version__="1.34.8",K.sessionID="session-"+Date.now(),K.asyncPluginIndex=0,K),M=new S({name:"aid",aid:"",init:function(e){var t=wx||qq;try{var n=!0!==e&&e||t.getStorageSync("AEGIS_ID");n||(n="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){var t=16*Math.random()|0;return("x"===e?t:3&t|8).toString(16)})),t.setStorageSync("AEGIS_ID",n)),this.aid=n}catch(e){}},onNewAegis:function(e){e.bean.aid=this.aid,e.config.aid=this.aid}}),B=wx||qq,J=[],V=B.request,$=!1,W=new S({name:"reportApiSpeed",override:!1,onNewAegis:function(e,t){this.override||(this.override=!0,this.hackRequest(e.config))},hackRequest:function(e){var t=this,n=0;A({onStart:function(){n=Date.now()},success:function(i,o){var r,u,f,p={method:o.method||"get",url:s(o.url),duration:Date.now()-n,status:i.statusCode,isHttps:(r=o.url,/^https/.test(r)),type:"fetch"},h="req url: "+p.url+" \n                        \nreq method: "+p.method+" \n                        \nreq param: "+a(o.data)+" \n                        \nres duration: "+p.duration+" \n                        \nres status: "+i.statusCode+" \n                        \nres data: "+JSON.stringify(i.data);t.publishNormalLog({msg:h,level:c.API_RESPONSE}),t.publishSpeedLog(p),("function"==typeof(null===(r=e.api)||void 0===r?void 0:r.retCodeHandler)?(f=(u=e.api.retCodeHandler(i.data,o.url,o,i)).code,u=u.isErr,p.ret=f,u):(u=function(e,t){var n;try{"string"==typeof e&&(e=JSON.parse(e)),"function"==typeof(null===(n=null==t?void 0:t.ret)||void 0===n?void 0:n.join)&&(l=[].concat(t.ret.map((function(e){return e.toLowerCase()}))));var i=Object.getOwnPropertyNames(e).filter((function(e){return-1!==l.indexOf(e.toLowerCase())}));return i.length?""+e[i[0]]:"unknown"}catch(e){return"unknown"}}(i.data,e.api),p.ret=u,p=(p=null===(i=e.api)||void 0===i?void 0:i.errCode)&&[].concat(p),f=(f=null===(i=e.api)||void 0===i?void 0:i.code)&&[].concat(f),p&&-1!==p.indexOf(u)||f&&-1===f.indexOf(u)||!p&&!f&&"0"!==u&&"unknown"!==u))&&t.publishNormalLog({msg:h,level:c.RET_ERROR})}})},publishSpeedLog:function(e){this.$walk((function(t){t.speedLogPipeline(e)}))},publishApiRes:function(e){this.$walk((function(t){t.normalLogPipeline(e)}))},publishNormalLog:function(e){this.$walk((function(t){t.normalLogPipeline(e)}))}}),H=wx||qq,G=(E=new S({name:"onError",init:function(){this.listenError(),this.hackRequest()},listenError:function(){var e=this;H.onError((function(t){t&&e.publishErrorLog({msg:t,level:c.ERROR})}))},publishErrorLog:function(e){this.$walk((function(t){t.normalLogPipeline(e)}))},hackRequest:function(){var e=this;A({complete:function(t,n){var i=t.errMsg,o=t.statusCode,r=t.data;t="",-1<i.indexOf("timeout")?t="timeout":-1<i.indexOf("fail")||!o||o<0?t="failed":400<=o&&(t="error"),t&&e.publishErrorLog({msg:"AJAX_ERROR: request "+t+"\n                  \nres status: "+o+"\n                  \nreq url: "+n.url+"\n                  \nreq method: "+n.method+"\n                  \nreq body: "+a(r)+".",level:c.AJAX_ERROR})}})}}),new S({name:"reportAssetSpeed",isStart:!1,onNewAegis:function(e){this.isStart||(this.isStart=!0,this.start(e))},entryTypes:["render","script"],start:function(){var e=this,t=wx||qq;t.getPerformance&&t.getPerformance().createObserver((function(t){t.getEntries().forEach((function(t){if(t.duration)switch(t.entryType){case"render":e.publishPagePerformance(t);break;case"script":e.publishAssetLog(t)}}))})).observe({entryTypes:this.entryTypes})},generateLog:function(e){return{url:s(e.path||e.moduleName)+"js",method:"get",duration:Number(e.duration.toFixed(2)),status:200,type:"static",isHttps:!0,urlQuery:"",domainLookup:0,connectTime:0}},publishAssetLog:function(e){var t=this;this.$walk((function(n){n.speedLogPipeline(t.generateLog(e))}))},publishSpeedLog:function(e){this.$walk((function(t){t.speedLogPipeline(e)}))},publishPagePerformance:function(e){var t={dnsLookup:0,tcp:0,ssl:0,ttfb:0,contentDownload:0,domParse:0,resourceDownload:0,firstScreenTiming:e.duration};this.$walk((function(e){e.send({url:e.config.performanceUrl,data:t})}))}}));function K(e){var t=U.call(this,e)||this;t.originRequest=D,t.speedLogPipeline=P([w(t.config),v(t),function(e,n){t.lifeCycle.emit("beforeReportSpeed",e);var i=t.config.beforeReportSpeed;if((e="function"==typeof i?e.filter((function(e){return!1!==i(e)})):e).length)return n(e)},function(e){t.send({url:""+t.config.speedUrl,method:"post",data:L(e,t.bean)})}]),t.requestQueue=[],t.requesting=!1,t.send=function(e,i,o){if(e.url&&t.bean.id){if(!t.requesting){t.requesting=!0;var r,s=e.url;t.config.whiteListUrl===s&&(r=i,i=function(e){null==r||r(JSON.stringify(e.data))}),!1!==e.addBean&&(s=s+(-1===s.indexOf("?")?"?":"&")+t.getBean);var a=e.method||"get",c=function(){t.requesting=!1;var e=t.requestQueue.shift();e&&t.send(e.options,e.success,e.fail)},u=e,l=t.config.onBeforeRequest;return(u=l?l(e,t):u)&&u.url?("get"===a?(s=function(e,t){if("string"!=typeof e)return"";if("object"==n(t)&&t){var i=Object.getOwnPropertyNames(t).map((function(e){var n=t[e];return e+"="+("string"==typeof n?encodeURIComponent(n):encodeURIComponent(JSON.stringify(n)))})).join("&").replace(/eval/gi,"evaI");return e+(-1===e.indexOf("?")?"?":"&")+i}return e}(s,u.data),t.originRequest({url:s,success:i,fail:o,complete:c})):("string"==typeof u.data&&(u.data=u.data.replace(/eval/gi,"evaI")),t.originRequest({url:s,header:u.contentType?{"content-type":u.contentType}:void 0,method:"POST",data:u.data,success:i,fail:o,complete:c})),!0):(s="",u||(s="Sending request blocked",console.log(s)),u.url||(s="Please handle the parameters reasonably, options.url is necessary",console.warn(s)),null==o||o(s),c(),!1)}t.requestQueue.push({options:e,success:i,fail:o})}};try{e.offlineLog&&t.initOfflineLog(),t.init(e),t.extendBean("sessionId",K.sessionID),t.extendBean("referer",(N("getLaunchOptionsSync")?I.getLaunchOptionsSync():{scene:""}).scene||"")}catch(e){console.warn(e),console.log("%c以上错误发生在初始化 Aegis 的过程中，将会影响您正常使用 Aegis，\n建议您联系 aegis-helper，进行反馈，感谢您的支持。","color: red"),t.sendSDKError(e)}return t}function Q(){this.constructor=j}function X(e){var t,n,i=this,o=(e=void 0===(e=(o=void 0===e?{}:e).path)?"/.aegis.offline.log":e,void 0===(o=o.limit)?2e4:o);this.offlineBuffer=[],this.insertLog=(t=null,n=[],function(e){n=n.concat(e),t=t||setTimeout((function(){t=null;var e,o=i.fileSystem,r=i.filePath,s=n.map((function(e){return JSON.stringify(e)})).join("\n")+"\n";s&&(e=function(e){e?i.checkLimit(s,(function(){n=[]})):o.writeFile({data:s,filePath:r,encoding:"utf8",fail:function(e){console.error(e)},success:function(){n=[]}})},o.access({path:r,success:function(){e(!0)},fail:function(){e()}}))}),2e3)}),this.ready=function(e){i.fileSystem?setTimeout((function(){e(null)}),0):(e(new Error("getFileSystemManager file")),i.offlineLog=!1)},this.clearLogs=function(){var e=i.fileSystem,t=i.filePath;e.writeFile({filePath:t,data:"",fail:function(){e.unlinkSync(t)}})},this.save2Offline=function(e,t){e=(e=Array.isArray(e)?e:[e]).map((function(e){return"string"==typeof e&&(e={msg:e}),function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)throw new TypeError("Cannot convert undefined or null to object");for(var n=Object(e[0]),i=1;i<e.length;i++){var o=e[i];if(null!==o)for(var r in o)Object.prototype.hasOwnProperty.call(o,r)&&(n[r]=o[r])}return n}({id:t.id,uin:t.uin,time:+Date.now(),version:t.version,from:g()},e)})),i.fileSystem?i.insertLog(e):(i.fileSystem||i.offlineBuffer.length||i.ready((function(e){e?console.error(e):i.offlineBuffer.length&&(i.addLogs(i.offlineBuffer),i.offlineBuffer=[])})),i.offlineBuffer=i.offlineBuffer.concat(e))},this.addLogs=function(e){i.fileSystem&&i.insertLog(e)},this.filePath=I.env.USER_DATA_PATH+e,this.fileSystem=I.getFileSystemManager(),this.limitSize=o}return new S({name:"pagePerformance"}),S=new S({name:"pagePerformance",onNewAegis:function(e){try{N("getPerformance")&&this.getFirstScreenTiming(e),this.setPagePV(e)}catch(e){}},getFirstScreenTiming:function(e){var t,n=this;I.getPerformance().createObserver((function(i){for(var o=i.getEntries(),r=0;r<o.length;r++){var s=o[r],a=s.duration<0?0:s.duration;if("firstRender"===s.name){t={dnsLookup:0,tcp:0,ssl:0,ttfb:0,contentDownload:0,domParse:0,resourceDownload:0,firstScreenTiming:a},n.publish(t,e);break}}})).observe({entryTypes:["render"]})},publish:function(e,t){var n,i,o=[],r=this.$getConfig(t),s=-1===(null===(n=t.config.performanceUrl)||void 0===n?void 0:n.indexOf("?"))?"?":"&";for(i in e)o.push(i+"="+e[i]);"function"==typeof r.urlHandler?this.$walk((function(e){e.send({url:t.config.performanceUrl+s+o.join("&")+"&from="+(encodeURIComponent(r.urlHandler())||window.location.href),beanFilter:["from"],type:u.PERFORMANCE})})):this.$walk((function(e){e.send({url:t.config.performanceUrl+s+o.join("&"),type:u.PERFORMANCE})}))},setPagePV:function(e){var t=this;I.onAppRoute&&I.onAppRoute((function(e){"appLaunch"!==e.openType&&t.$walk((function(e){e.send({url:""+e.config.pvUrl,type:u.PV})}))}))}}),F.use(E),F.use(W),F.use(M),F.use(G),F.use(S),F}))}),(function(e){return t({}[e],e)})),t(1628216536242)); 
 			}); 
		define("utils/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getImageWithRetry=void 0;var e={};exports.getImageWithRetry=function t(o){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=o.src,r=o.onSuccess,c=o.onFail,n=o.maxTimes,a=void 0===n?3:n;e[i]?r&&r(e[i]):wx.getImageInfo({src:i,success:function(t){e[i]=t,r&&r(t)},fail:function(){(s+=1)>=a?c&&c():t(o,s)}})}; 
 			}); 
		define("utils/verifyTicket.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(t,e,c,r,s){if("TencentCaptcha"!==t)return;wx.request({url:"https://trpc-test.captcha.qq.com/verifyticket",data:{randstr:c,ticket:e,jscode:r},success:function(t){s("校验票据结果 ".concat(JSON.stringify(t.data)))},fail:function(t){s("校验票据接口错误 ".concat(JSON.stringify(t.errMsg)))}})}; 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx3acdde82f7cf0e6e/components/captcha.js';global.__wxRouteBegin = true; 	define("components/captcha.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";var t=require("../@babel/runtime/helpers/interopRequireWildcard"),i=require("../@babel/runtime/helpers/interopRequireDefault"),e=require("../utils/index"),n=require("./moving-item"),s=i(require("../common/event-motion")),o=i(require("../common/languge-chooser")),a=t(require("./language-pack")),r=i(require("../common/showHideBehaviors"));function c(){}new(i(require("@tencent/aegis-mp-sdk")).default)({id:"AhPIQNzsQglsmtRMoD",reportApiSpeed:!0,whiteListUrl:"",repeat:2});var h="https://t.captcha.qq.com",u=wx.getSystemInfoSync();function g(t,i,e){if("function"!=typeof i)throw new Error("验证码插件: 参数callback错误");if("function"==typeof t.show){var n=e||{};this.self=t,this.callback=i,this.options=n,this.successInit=!0}else{var s=wx.getSystemInfoSync();i({ret:3,errorMessage:"小程序基础库不支持 当前版本".concat(s.SDKVersion)})}}Component({properties:{appId:String},data:{enableDark:"",instruction:"",transitionClass:"",capthcaData:"cap",curLanguage:"",loadingErrorText:"",verifySuccessText:"",verifyErrorText:"",securityTitle:"安全验证",languageChooser:null,requesting:!1,areaBoundary:[],bgStyles:{img:"",height:0,pos:"",size:""},imgRate:1,spriteImg:"",iconBgWidth:0,iconBgHeight:0,btnBarHeight:70,iconData:[],movingItemData:{initCssPos:[],movingStartCssPos:[],curCssPos:[]},oneMotionVerify:!0},methods:{isAbortAction:function(){return!this.data.showModalClass},clearElements:function(){this.setData({iconData:[],bgStyles:{img:"",height:0,pos:"",size:""}})},getPrehandleData:function(t){var i=this;this.setData({requesting:!0}),this.changeCoverStatus("loading"),wx.request({timeout:15e3,url:"".concat(h,"/cap_union_prehandle"),data:{lang:u.language.toLowerCase().replace(/_/g,"-"),sid:this.sid,uid:this.uid,customize_aid:this.appid},success:function(e){if(!i.isAbortAction()){var n=e.data;n&&"27"===n.subcapclass?t(n):i.onError("get captcha request type error ".concat(n&&n.subcapclass||n.code," ").concat(n.message||""))}},fail:function(t){i.isAbortAction()||i.onError("get captcha request error ".concat(t&&t.errMsg))},complete:function(){i.setData({requesting:!1})}})},show:function(t){var i=this,e=t.callback,n=t.options,s=n.ready,o=n.enableDarkMode,a=n.bizState;this.callback=e,this.bizState=a,this.ready="function"==typeof s?s:c;var r=o?"dark":"";this.data.enableDark!==r&&this.setData({enableDark:r});var h=n.sid,u=n.uid,g=n.appid;this.sid=h||"",this.uid=u||"",this.appid=g||"",this.showOverlay(),this.showLoading(),this.initFromPrehandle((function(){i.ready(),i.hideLoading(),i.showPopup(),i.resizeStatusSize()}))},initFromPrehandle:function(t){var i=this;this.getPrehandleData((function(e){t&&t();var n=e.data.dyn_show_info;i.refreshLanguage(n.lang),i.refreshText(),i.initElments(e,n)}))},initElments:function(t,i){var e=this;this.clearElements(),this.initConfig(t,i);var n="".concat(h).concat(i.sprite_url);this.hideBgByOpacity(),this.loadBg({spriteUrl:n,config:i.bg_elem_cfg,onSuccess:function(t){e.isAbortAction()||e.loadIcons({imgResult:t,iconList:i.fg_elem_list,iconBindings:i.fg_binding_list,onSuccess:function(){e.isAbortAction()||setTimeout((function(){e.changeCoverStatus(),e.showBgWithOpacity()}),300)},onFail:function(){e.isAbortAction()||e.changeCoverStatus("error")}})},onFail:function(){e.isAbortAction()||e.changeCoverStatus("error")}})},initConfig:function(t,i){if(this.sess=t.sess,!this.sid){var e=t.sid;this.sid=e||""}var n=i.instruction,s=i.verify_trigger_cfg;n=n||"",this.setData({oneMotionVerify:!s,instruction:n})},loadBg:function(t){var i=this,n=function(t,e){i.bgImgResult=t,i.imgResult=t,e&&(i.bgImgResult=e),i.setBgSize((function(){a&&a(t)}))},s=t.config,o=t.spriteUrl,a=t.onSuccess,r=t.onFail;this.bgConfig=s,this.spriteUrl=o;var c=s.img_url&&"".concat(h).concat(s.img_url);this.useSprite=!c,this.imgUrl=c,(0,e.getImageWithRetry)({src:o,onSuccess:function(t){i.useSprite?n(t):(0,e.getImageWithRetry)({src:c,onSuccess:function(i){n(t,i)},onFail:function(){r&&r()}})},onFail:function(){r&&r()}})},setBgSize:function(t){var i=this,e=this.bgConfig,n=this.bgImgResult,s=this.spriteUrl,o=e.size_2d,a=o[0],r=o[1],c=e.sprite_pos,h=c[0],u=c[1];this.getElRect("#bgImg",(function(e){var c=e.width/a,g=r*c,f=n.width*c,l=n.height*c,d=h*c,p=u*c;i.setData({areaBoundary:[o[0]*c,o[1]*c],imgRate:c,bgStyles:{img:i.useSprite?s:i.imgUrl,height:g,pos:i.useSprite?"".concat(-d,"px ").concat(-p,"px"):"auto",size:i.useSprite?"".concat(f,"px ").concat(l,"px"):"".concat(n.width*c,"px ").concat(n.height*c,"px")}}),t&&t()}))},getElRect:function(t,i){this.createSelectorQuery().select(t).boundingClientRect((function(t){i(t)})).exec()},loadIcons:function(t){var i=t.iconList,e=t.iconBindings,s=t.onSuccess,o={};this.iconList=i,this.setIconStyle();for(var a=0;a<i.length;a++){var r=this.iconStylesData[a],c=i[a],h=c.id,u={moveConfig:c.move_cfg,onChange:this.getOnChangePosFn(a),id:h,initCssPos:[r.left,r.top],initPos:[c.init_pos[0],c.init_pos[1]],boundary:[this.data.areaBoundary[0]-r.width,this.data.areaBoundary[1]-r.height]},g=(0,n.getNewIconItem)(u);o[h]=g}if(this.iconInstancesMap=o,e)for(var f=0;f<e.length;f++){var l=e[f],d=l.master,p=l.slave,v=o[d],m=o[p];v.bindSlave(m)}s&&s()},setIconStyle:function(){var t=this,i=this.iconList,e=this.imgResult,n=this.spriteUrl,s=this.getIconsStyleData(i);this.iconStylesData=s,this.setData({iconData:s.map((function(i){var s=i;return s.src=n,s.bgImgWidth=e.width*t.data.imgRate,s.bgImgHeight=e.height*t.data.imgRate,s}))})},resizeIconInstance:function(){var t=this,i=this.iconInstancesMap,e=this.iconStylesData;Object.keys(i).forEach((function(i){for(var n=0;n<e.length;n++){var s=e[n];"".concat(s.id)===i&&t.iconInstancesMap[i].resize({initCssPos:[s.left,s.top],boundary:[t.data.areaBoundary[0]-s.width,t.data.areaBoundary[1]-s.height]})}}))},resizeIcons:function(){this.setIconStyle(),this.resizeIconInstance()},loadIconImgs:function(t,i){for(var n=t.length,s=[],o=!1,a=function(t,e){o||(s[t]=e,0===(n-=1)&&i(null,s))},r=function(){o||(i("err"),o=!0)},c=0;c<t.length;c++)(0,e.getImageWithRetry)({src:t[c],onSuccess:a.bind(null,c),onFail:r})},getOnChangePosFn:function(t){var i=this;return function(e){var n=e[0],s=e[1],o=i.data.iconData,a=o[t];a.left=n,a.top=s,o[t]=a,i.setData({iconData:o})}},getIconsStyleData:function(t){var i=this,e=this.data.imgRate;return this.movingItems=[],t.map((function(t,n){var s=t.id,o=t.size_2d,a=t.sprite_pos,r=t.init_pos,c=r[0]*e,h=r[1]*e;return i.movingItems.push([c,h]),{id:s,zIndex:n+1,bgPosLeft:-a[0]*e,bgPosTop:-a[1]*e,width:o[0]*e,height:o[1]*e,left:c,top:h}}))},onTouchStart:function(t){if(!this.data.requesting){var i=t.target.dataset.id,e=this.getEventPos(t),n=e[0],o=e[1];this.eventMotion=new s.default([n,o]),this.movingItem=this.iconInstancesMap[i]}},onTouchMove:function(t){if(!this.data.requesting&&this.movingItem){var i=this.getEventPos(t),e=i[0],n=i[1],s=this.eventMotion.move([e,n]);this.movingItem.checkMoveBoundary(s,!0)}},onTouchEnd:function(){var t=this;!this.data.requesting&&this.movingItem&&(this.movingItem=null,this.data.oneMotionVerify?this.verify():Object.keys(this.iconInstancesMap).forEach((function(i){t.iconInstancesMap[i].endMove()})))},refresh:function(){var t=this;this.data.requesting||this.getRefreshData((function(i){if(!t.isAbortAction()){var e=i.ret,n={0:function(){t.initElments(i,i.data)},default:function(){t.refreshMax()}},s=n.default;Object.keys(n).forEach((function(t){t==="".concat(e)&&(s=n[t])})),s()}}))},getRefreshData:function(t){var i=this;this.setData({requesting:!0}),this.changeCoverStatus("loading"),wx.request({timeout:15e3,method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},url:"".concat(h,"/cap_union_new_getsig"),data:{sess:this.sess,sid:this.sid},success:function(e){if(!i.isAbortAction()){var n=e.data;t(n)}},fail:function(){i.isAbortAction()||i.changeCoverStatus("error")},complete:function(){i.setData({requesting:!1})}})},refreshMax:function(){this.initFromPrehandle()},reInitPos:function(){var t=this;this.setData({transitionClass:"transition-left"}),Object.keys(this.iconInstancesMap).forEach((function(i){t.iconInstancesMap[i].reInit()})),setTimeout((function(){t.setData({transitionClass:""})}),300)},verify:function(){var t=this;this.setData({requesting:!0});var i={0:function(i){t.verifySuccess(i)},50:function(){t.verifyFail()},9:function(){t.verifyFailRefresh()},12:function(){t.verifyError()},20:function(){t.sessionTimeout()},default:function(){t.sessionTimeout()}},e=[];Object.keys(this.iconInstancesMap).forEach((function(i){e=e.concat(t.iconInstancesMap[i].getReportData(t.data.imgRate))})),wx.request({timeout:15e3,method:"POST",url:"".concat(h,"/cap_union_new_verify"),header:{"content-type":"application/x-www-form-urlencoded"},data:{ans:JSON.stringify(e),sess:this.sess,sid:this.sid,uid:this.uid},success:function(e){if(!t.isAbortAction()){var n=e.data,s=n.errorCode,o=n.sess;t.sess=o;var a=i.default;Object.keys(i).forEach((function(t){t==="".concat(s)&&(a=i[t])})),setTimeout((function(){a(n)}),0)}},fail:function(){t.isAbortAction()||t.verifyHttpError()},complete:function(){t.setData({requesting:!1})}})},verifySuccess:function(t){var i=this,e=t.ticket,n=t.randstr;this.changeCoverStatus("success"),setTimeout((function(){i.callback({ret:0,ticket:e,randstr:n,bizState:i.bizState}),i.hideOverlay(),i.hidePopup()}),500)},verifyFail:function(){var t=this;this.showTip(this.data.languageChooser.getWord("c9")),this.reInitPos(),setTimeout((function(){t.hideTip()}),1500)},verifyFailRefresh:function(){var t=this;this.showTip(this.data.languageChooser.getWord("puzzle8")),this.refresh(),setTimeout((function(){t.hideTip()}),1500)},verifyError:function(){var t=this;this.changeCoverStatus("verifyError"),setTimeout((function(){t.refresh()}),1500)},verifyHttpError:function(){var t=this;this.changeCoverStatus("verifyError"),setTimeout((function(){t.refresh()}),1500)},sessionTimeout:function(){this.initFromPrehandle()},onError:function(t){this.hideEles(),"function"==typeof this.callback&&this.callback({ret:3,errorMessage:t,bizState:this.bizState})},hideEles:function(){this.hideLoading(),this.hidePopup(),this.hideOverlay()},close:function(){this.hideEles(),this.callback({ret:2})},getEventPos:function(t){var i=t.touches[0];return[i.clientX,i.clientY]},refreshLanguage:function(t){if(t!==this.data.curLanguage){t=t||"zh-cn";var i=this.data.languageChooser||new o.default(a.keys,a.all);i.init(t),this.setData({curLanguage:t,languageChooser:i})}},refreshText:function(){this.setData({securityTitle:this.data.languageChooser.getWord("c2"),loadingErrorText:this.data.languageChooser.getWord("c14"),verifySuccessText:this.data.languageChooser.getWord("c16"),verifyErrorText:this.data.languageChooser.getWord("puzzle9")})},resizeBtnHeight:function(t){this.setData({btnBarHeight:t})},destroy:function(){this.hideEles()},resizeStatusSize:function(){var t=this,i=4,e=0,n=0,s=function(){i>0||t.resizeBtnHeight(e-n)};this.getElRect("#popup",(function(t){i-=1,e=t.height,s()})),this.getElRect("#title",(function(t){i-=1,n+=t.height,s()})),this.getElRect("#instruction",(function(t){i-=1,n+=t.height,s()})),this.getElRect("#operationArea",(function(t){i-=1,n+=t.height,s()}))}},pageLifetimes:{resize:function(){var t=this;this.isAbortAction()||(this.onTouchEnd(),setTimeout((function(){t.resizeStatusSize(),t.setBgSize((function(){t.resizeIcons()}))}),20))}},lifetimes:{ready:function(){this.resizeStatusSize()}},behaviors:["wx://component-export",r.default],export:function(){return g.bind(null,this)}}),g.prototype.show=function(){this.successInit&&this.self.show({callback:this.callback,options:this.options})},g.prototype.destroy=function(){this.successInit&&this.self.destroy()}; 
 			}); 	require("components/captcha.js");
 		global.__wxRoute = '__plugin__/wx3acdde82f7cf0e6e/pages/hello-page';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx3acdde82f7cf0e6e/pages/hello-page.js';	define("pages/hello-page.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";Page({data:{},onLoad:function(){console.log("This is a plugin page!")}}); 
 			}); 
	require("pages/hello-page.js");
 	
				global.publishDomainComponents({
			"plugin://wx3acdde82f7cf0e6e/captcha":"plugin-private://wx3acdde82f7cf0e6e/components/captcha","plugin://wx3acdde82f7cf0e6e/hello-page":"plugin-private://wx3acdde82f7cf0e6e/pages/hello-page"
	})
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wx3acdde82f7cf0e6e");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={"m_./modules/account/pages/linkcar/linkcar.wxml:helper":np_0,"m_./modules/account/pages/logincar/logincar.wxml:helper":np_1,"m_./modules/account/pages/phoneauth/phoneauth.wxml:helper":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./modules/account/pages/linkcar/linkcar.wxml']={};
f_['./modules/account/pages/linkcar/linkcar.wxml']['helper'] =nv_require("m_./modules/account/pages/linkcar/linkcar.wxml:helper");
function np_0(){var nv_module={nv_exports:{}};var nv_isPhoneValid = (function (nv_phone){var nv_reg = nv_getRegExp('^1[\x5cd]{10}$','g');return(nv_reg.nv_test(nv_phone))});var nv_isCodeValid = (function (nv_code){var nv_reg = nv_getRegExp('^[\x5cd]{6}$','g');return(nv_reg.nv_test(nv_code))});var nv_linkBtnEnable = (function (nv_phone,nv_code){return(nv_isCodeValid(nv_code) && nv_isPhoneValid(nv_phone))});nv_module.nv_exports = ({nv_isPhoneValid:nv_isPhoneValid,nv_linkBtnEnable:nv_linkBtnEnable,nv_isCodeValid:nv_isCodeValid,});return nv_module.nv_exports;}

f_['./modules/account/pages/logincar/logincar.wxml']={};
f_['./modules/account/pages/logincar/logincar.wxml']['helper'] =nv_require("m_./modules/account/pages/logincar/logincar.wxml:helper");
function np_1(){var nv_module={nv_exports:{}};var nv_isPhoneValid = (function (nv_phone){var nv_reg = nv_getRegExp('^1[\x5cd]{10}$','g');return(nv_reg.nv_test(nv_phone))});var nv_isCodeValid = (function (nv_code){var nv_reg = nv_getRegExp('^[\x5cd]{6}$','g');return(nv_reg.nv_test(nv_code))});var nv_formatPhone = (function (nv_phone){var nv_arr = nv_phone.nv_split('');return(nv_arr.nv_slice(0,3).nv_join('') + '****' + nv_arr.nv_slice(7,11).nv_join(''))});var nv_phoneSetEnable = (function (nv_phone,nv_code){return(nv_isCodeValid(nv_code) && nv_isPhoneValid(nv_phone))});var nv_packageInfoMap = ({'nv_com.tencent.wecarflow':({nv_name:'爱趣听',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecarflow.png',nv_img:'./images/wecarflow.png',}),'nv_com.tencent.wecar':({nv_name:'随行',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecar.png',nv_img:'./images/wecar.png',}),'nv_com.tencent.wecar.karaoke':({nv_name:'全民k歌',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecar-karaoke.png',nv_img:'./images/karaoke.png',}),});var nv_getPackageInfo = (function (nv_packageName){return(nv_packageInfoMap[((nt_0=(nv_packageName),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || ({}))});nv_module.nv_exports = ({nv_isPhoneValid:nv_isPhoneValid,nv_formatPhone:nv_formatPhone,nv_phoneSetEnable:nv_phoneSetEnable,nv_getPackageInfo:nv_getPackageInfo,nv_isCodeValid:nv_isCodeValid,});return nv_module.nv_exports;}

f_['./modules/account/pages/phoneauth/phoneauth.wxml']={};
f_['./modules/account/pages/phoneauth/phoneauth.wxml']['helper'] =nv_require("m_./modules/account/pages/phoneauth/phoneauth.wxml:helper");
function np_2(){var nv_module={nv_exports:{}};var nv_isPhoneValid = (function (nv_phone){var nv_reg = nv_getRegExp('^1[\x5cd]{10}$','g');return(nv_reg.nv_test(nv_phone))});var nv_isCodeValid = (function (nv_code){var nv_reg = nv_getRegExp('^[\x5cd]{6}$','g');return(nv_reg.nv_test(nv_code))});var nv_formatPhone = (function (nv_phone){var nv_arr = nv_phone.nv_split('');return(nv_arr.nv_slice(0,3).nv_join('') + '****' + nv_arr.nv_slice(7,11).nv_join(''))});var nv_phoneSetEnable = (function (nv_phone,nv_code){return(nv_isCodeValid(nv_code) && nv_isPhoneValid(nv_phone))});var nv_packageInfoMap = ({'nv_com.tencent.wecarflow':({nv_name:'爱趣听',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecarflow.png',}),'nv_com.tencent.wecar':({nv_name:'随行',nv_icon:'https://static.img.tai.qq.com/mp/account/logo/icon-wecar.png',}),});var nv_getPackageInfo = (function (nv_packageName){return(nv_packageInfoMap[((nt_0=(nv_packageName),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || ({}))});nv_module.nv_exports = ({nv_isPhoneValid:nv_isPhoneValid,nv_formatPhone:nv_formatPhone,nv_phoneSetEnable:nv_phoneSetEnable,nv_getPackageInfo:nv_getPackageInfo,nv_isCodeValid:nv_isCodeValid,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/components/bind-phone/BindPhoneReporter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),t=getApp({allowDefault:!0}),l=function(){return r((function r(){e(this,r)}),null,[{key:"report",value:function(e){return t.tms.getReporter().report({13:2,14:5,26:4,27:e})}}])}();l.actionCategory=4,l.actionEvents={WX:4001,user:4002},module.exports=l;
},{isPage:false,isComponent:false,currentFile:'modules/account/components/bind-phone/BindPhoneReporter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/components/bind-phone/BindPhoneReporter.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("./BindPhoneReporter"))&&e.__esModule?e:{default:e};describe("BindPhoneReporter",(function(){test("it should report bind phone event correctly",(function(){var e=jest.fn();t.default.__set__("app",{tms:{getReporter:function(){return{report:e}}}});var r=t.default.__get__("app"),o=t.default.actionEvents.openFromTmplMsg;t.default.report(o),expect(r.tms.getReporter().report).lastCalledWith(expect.objectContaining({13:2,14:5,26:t.default.actionCategory,27:o}))}))}));
},{isPage:false,isComponent:false,currentFile:'modules/account/components/bind-phone/BindPhoneReporter.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=l(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../@babel/runtime/helpers/createClass"),u=l(require("./Model")),o=l(require("@tmsfe/tms-core")),c=l(require("@tmsfe/tms-runtime"));function l(e){return e&&e.__esModule?e:{default:e}}var s=getApp({allowDefault:!0}),i=s.tms.getLogManager(),d=s.tms.getRealtimeLogManager(),f=exports.default=function(){function l(){r(this,l)}return a(l,null,[{key:"showResult",value:function(e){var t=e.text,n=e.content,r=void 0===n?"":n,a=e.title,u="/modules/account/pages/showresult/showresult";u+="?title=".concat(void 0===a?"温馨提示":a,"&text=").concat(t,"&content=").concat(r),e.redirect?wx.redirectTo({url:u}):wx.navigateTo({url:u})}},{key:"report",value:function(e,t,n){return getApp({allowDefault:!0}).tms.getReporter().report({4:t,13:2,14:5,26:n,27:e})}},{key:"isIPX",value:function(){var e=wx.getSystemInfoSync();return!e||!e.model||-1!==e.model.search("iPhone X")||/unknown.*iphone/.test(e.model)}},{key:"getUserInfo",value:(f=n(e.default.mark((function n(){var r,a,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={headImgUrl:"",nickname:"",phone:""},e.prev=1,e.next=4,l.getUserId();case 4:return a=e.sent,e.t0=t,e.t1=t({userId:a},r),e.next=9,u.default.queryUserInfo(a);case 9:e.t2=e.sent,r=(0,e.t0)(e.t1,e.t2),e.next=18;break;case 13:e.prev=13,e.t3=e.catch(1),o={name:"getUserInfo",param:{},err:e.t3},d.info(JSON.stringify(o)),i.log(o);case 18:return e.abrupt("return",r);case 19:case"end":return e.stop()}}),n,null,[[1,13]])}))),function(){return f.apply(this,arguments)})},{key:"checkAndUpdateUserInfo",value:(s=n(e.default.mark((function t(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,u.default.getIsUserDeleted();case 2:if(!(n=e.sent).deleted){e.next=7;break}c.default.login().then((function(e){var t="test"===o.default.getEnvInfo().appEnv?"userInfoTest":"userInfoFormal";return o.default.setAuthInfo(e),wx.setStorageSync(t,e),Promise.resolve(e)})),e.next=8;break;case 7:return e.abrupt("return",Promise.resolve(n));case 8:case"end":return e.stop()}}),t)}))),function(){return s.apply(this,arguments)})}]);var s,f}();f.ErrCodes=u.default.ErrCodes,f.query=u.default.query,f.unbind=u.default.unbind,f.getLinkedCarAccount=u.default.getLinkedCarAccount,f.getLinkStatus=u.default.getLinkStatus,f.getCachedLinkAccount=u.default.getCachedLinkAccount,f.getLinkCode=u.default.getLinkCode,f.sendSmsCode=u.default.sendSmsCode,f.linkAccount=u.default.linkAccount,f.linkTspAcct=u.default.linkTspAcct,f.unlinkAccount=u.default.unlinkAccount,f.unlinkAcct=u.default.unlinkAcct,f.request2=u.default.request2,f.getCars=u.default.getCars,f.getCurrentCar=u.default.getCurrentCar,f.requestSinan=u.default.requestSinan,f.getVAcctInfo=u.default.getVAcctInfo,f.linkAcct=u.default.linkAcct,f.updateUserInfo=u.default.updateUserInfo,f.getLoginStatus=u.default.getLoginStatus,f.getUserId=u.default.queryUserId,f.loginCar=u.default.loginCar,f.phoneCheck=u.default.phoneCheck,f.ClickTmplMsgReporter={actionCategory:5,actionEvents:{login:5001,linkAccount:5002,rmLinkAccount:5003,rmCarBind:5004}},f.LinkAccountReporter={actionCategory:2,actionEvents:{car:2001,miniPro:2002,login:2003}},f.LoginReporter={actionCategory:1,actionEvents:{openFromTmplMsg:1030,clickLoginBtn:1040,loginSucc:1050,loginFail:1060}},f.hidePhoneCenter=function(e){var t=e&&e.length;if(!t)return"";var n=Math.ceil(t/3),r=Math.floor((t-n)/2),a=t-n-r,u=e.substr(r,n).replace(/./g,"*"),o=e.substr(0,r),c=e.substr(-a);return"".concat(o).concat(u).concat(c)};
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,n=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),u=getApp({allowDefault:!0}),o=u.tms.getLogManager(),a={NET_ERR:-2,SERVER_ERR:10,OK:0,INVALID_PARAM:20,LINK_UNUSABLE:300,USER_LINKED:314,VUSER_LINKED:315};(exports.default=function(){function c(){r(this,c)}return t(c,null,[{key:"query",value:function(e,n){return new Promise((function(r,t){u.tms.createRequest().post("account/bindstatus",{wecarId:e,sceneId:n}).then((function(e){if(void 0===e.state)return o.log("/account/bindstatus 接口返回数据错误, ".concat(JSON.stringify(e))),void t(e);r(e)}))}))}},{key:"unbind",value:function(e){return c.requestSinan("account/unbindcar",{wecarId:e},"post")}},{key:"getLinkedCarAccount",value:function(e){return c.requestSinan("account/getlinkedvehicleuser",{wecarId:e},"post").then((function(r){return wx.setStorage({key:"linkedAccount",data:n({wecarId:e},r)}),r}))}},{key:"getLinkStatus",value:function(e,n,r){return c.requestSinan("account/getlinkstatus",{vUserId:n,linkCode:r,wecarId:e},"post")}},{key:"getCachedLinkAccount",value:function(){return wx.getStorageSync("linkedAccount")}},{key:"sendSmsCode",value:function(e,n){return c.requestSinan("acct/sendsms",{vUserId:n,wecarId:e},"post")}},{key:"getLinkCode",value:function(e,n){return c.requestSinan("account/sendsms",{vUserId:n,wecarId:e},"post")}},{key:"linkAccount",value:function(e,n,r,t,u,o){return c.requestSinan("account/linkvehicleuser",{vUserId:n,linkCode:t,wecarId:e,loginCode:o,smsCode:r,loginCar:!!u},"post")}},{key:"unlinkAccount",value:function(e,n){return c.requestSinan("account/unlinkvehicleuser",{vUserId:n,wecarId:e},"post").then((function(e){return wx.removeStorage({key:"linkedAccount"}),e}))}},{key:"unlinkAcct",value:function(e){return c.requestSinan("acct/unlinkacct",{vName:e},"post").then((function(e){return wx.removeStorage({key:"linkedAccount"}),e}))}},{key:"getCars",value:function(){return u.tms.getCarManager().getCarList()}},{key:"getCurrentCar",value:function(){var n=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e;return n.wecar_id=n.wecarId,n.carnumber=n.plate,n.logo_url=n.v2CarLogoImg,n};return e?Promise.resolve(n(e)):c.getCars().then((function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(0===r.length)return e={};var t=wx.getStorageSync("appLaunchOptions")||{},u=t.query,o=void 0===u?{}:u,a=o.wecarId,c=void 0===a?"":a;return c&&r.some((function(e){return e.wecarId===c}))?(e=r.filter((function(e){return e.wecarId===c}))[0]||{},n(e)):(e=r[0]||{},n(e))}))}},{key:"requestSinan",value:function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"post",o="get"===t?"get":"post",c=u.tms.createRequest();return c[o](e,r?n({},r):{}).then((function(e){return e&&e.errCode===a.OK?e.resData:Promise.reject(e)})).catch((function(e){var r=n({},e);return/request:fail/.test(r&&r.errMsg)&&(r.errCode=a.NET_ERR),Promise.reject(r)}))}},{key:"getVAcctInfo",value:function(e,n){if("string"!=typeof e||""===e){var r=new Error;return r.errCode=a.INVALID_PARAM,r.errMsg="车厂来源不合法",Promise.reject(r)}if("string"!=typeof n||""===n){var t=new Error;return t.errCode=a.INVALID_PARAM,t.errMsg="code不合法",Promise.reject(t)}return c.requestSinan("account/oem/info",{vehicleMaker:e,code:n},"get")}},{key:"linkAcct",value:function(e,n){if("string"!=typeof e||""===e){var r=new Error;return r.errCode=a.INVALID_PARAM,r.errMsg="车厂来源不合法",Promise.reject(r)}if("string"!=typeof n||""===n){var t=new Error;return t.errCode=a.INVALID_PARAM,t.errMsg="车厂账号ID不合法",Promise.reject(t)}return c.requestSinan("account/oem/link",{vehicleMaker:e,vUserId:n})}},{key:"linkTspAcct",value:function(e,n){return c.requestSinan("acct/linkacct",{wecarId:e,smsCode:n},"post")}},{key:"updateUserInfo",value:function(e){var r=e&&e.nickName,t="string"==typeof r?encodeURIComponent(r):"";return c.requestSinan("user/info",n(n({},e),{},{nickName:t}))}},{key:"getLoginStatus",value:function(e,n){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"0",t=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",u=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",o=isNaN(r)?0:parseInt(r,10);return c.requestSinan("account/getloginstatus",{wecarId:e,loginCode:n,extraData:t,sceneType:o,ver:u})}},{key:"loginCar",value:function(e,n,r){var t=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",u=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"";return c.requestSinan("account/logincar",{wecarId:e,loginCode:n,extraData:t,sceneType:isNaN(r)?0:parseInt(r,10),ver:u})}},{key:"phoneCheck",value:function(e){return c.requestSinan("acct/phonecheck",{wecarId:e})}},{key:"queryUserId",value:function(){return u.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"queryUserInfo",value:function(e){return c.requestSinan("user/getinfo",{searchUserId:e})}},{key:"getIsUserDeleted",value:function(){return c.requestSinan("acct/isuserdeleted ",{})}}])}()).ErrCodes=a;
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/Model.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../@babel/runtime/regenerator")),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("./Model"));function n(e){return e&&e.__esModule?e:{default:e}}var u=global.wx;describe("model.getLinkedCarAccount",(function(){test("调用getLinkedCarAccount时，应调用wx.setStorage",r(e.default.mark((function r(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.default.__get__("app"),a.default.__set__("app",t(t({},n),{},{tms:t(t({},n.tms),{},{createRequest:function(){return{post:function(){return Promise.resolve({errCode:0})}}}})})),"xxxxx",e.next=5,a.default.getLinkedCarAccount("xxxxx");case 5:expect(u.setStorage).toBeCalled();case 6:case"end":return e.stop()}}),r)})))),test("调用getCachedLinkAccount时，应调用wx.getStorageSync",r(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a.default.getCachedLinkAccount(),expect(u.getStorageSync).toBeCalled();case 2:case"end":return e.stop()}}),t)})))),test("调用unlinkAccount时，应调用wx.removeStorage",r(e.default.mark((function r(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.default.__get__("app"),a.default.__set__("app",t(t({},n),{},{tms:t(t({},n.tms),{},{createRequest:function(){return{post:function(){return Promise.resolve({errCode:0})}}}})})),"xxxxx","12345",e.next=6,a.default.unlinkAccount("xxxxx","12345");case 6:expect(u.removeStorage).toBeCalled();case 7:case"end":return e.stop()}}),r)})))),test("调用getCars时，应调用app.tms.getCarManager",r(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=getApp(),e.next=3,a.default.getCars();case 3:expect(r.tms.getCarManager).toBeCalled();case 4:case"end":return e.stop()}}),t)})))),test("调用getCurrentCar时，应调用wx.getStorageSync",r(e.default.mark((function r(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.default.__get__("app"),a.default.__set__("app",t(t({},n),{},{tms:t(t({},n.tms),{},{getCarManager:function(){return{getCarList:function(){return Promise.resolve([])}}}})})),e.next=4,a.default.getCurrentCar();case 4:expect(u.getStorageSync).toBeCalled();case 5:case"end":return e.stop()}}),r)}))))}));
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/Model.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/UserPhone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../@babel/runtime/helpers/createClass"),o=getApp({allowDefault:!0}),u=o.tms.createRequest(),s="",a=function(e){var r;switch(e){case-1:r="服务器错误";break;case 5:r="认证错误";break;case 100:r="手机号已被注册";break;case 150:r="请求太频繁";break;case 151:r="验证码错误";break;default:r=""}return r};exports.default=function(){function i(){t(this,i)}return n(i,null,[{key:"canModifyPhone",value:function(){return u.post("user/phone/inspect").then((function(e){return e&&0===e.errCode?e.resData:Promise.reject(e)}))}},{key:"getUserPhone",value:function(){return s?Promise.resolve(s):o.tms.getPhone().then((function(e){return i.setPhone(e),e}))}},{key:"getVerifyCode",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=wx.getStorageSync("userInfo")||{};return u.post("user/phone/authcode",{phone:e,checkUsed:!0,ticket:t.ticket,randstr:t.randstr,openId:n.openId}).then((function(e){var t=e.errCode;return 0===t?e:e?Promise.reject(r(r({},e),{},{errMsg:a(t)||"请稍后再试"})):Promise.reject(e)}))}},{key:"registerPhone",value:function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";return u.post("user/phone/regist",{isCipher:t?1:0,iv:n,phoneno:e,authcode:o}).then((function(n){var o=(n||{}).errCode;return 0===o?(t?i.setPhone(""):i.setPhone(e),n):n?Promise.reject(r(r({},n),{},{errMsg:a(o)||"注册失败"})):Promise.reject(n)}))}},{key:"modifyPhone",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return u.post("user/phone/modify",{phoneno:e,authcode:t}).then((function(t){var n=(t||{}).errCode;return 0===n?(i.setPhone(e),t):t?Promise.reject(r(r({},t),{},{errMsg:a(n)||"修改失败"})):Promise.reject(t)}))}},{key:"setPhone",value:function(r){var t=e(r);if("string"!==t&&"number"!==t)throw new Error("Illeagal data type to set phone number: ".concat(t));s=String(r)}},{key:"getPhoneSync",value:function(){return s}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/UserPhone.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/logic/UserPhone.test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),n=(e=require("./UserPhone"))&&e.__esModule?e:{default:e};describe("models/UserPhone test cases",(function(){describe("getUserPhone test cases",(function(){beforeEach((function(){n.default.setPhone("")})),test("it should return a rejected Promise if UserService.getPhone errors",(function(){var e={name:"mockErr"},o=n.default.__get__("app");n.default.__set__("app",t(t({},o),{},{tms:t(t({},o.tms),{},{getPhone:jest.fn().mockImplementation((function(){return Promise.reject(e)}))})}));var s=n.default.getUserPhone();expect(s).rejects.toBe(e)})),test("it should return cache phone number directly if cache exists",(function(){n.default.setPhone("1234567890");var e=n.default.getUserPhone();expect(e).resolves.toBe("1234567890")})),test("it should store phone after get user phone if no cached phone number",(function(){var e=n.default.__get__("app");n.default.__set__("app",t(t({},e),{},{tms:t(t({},e.tms),{},{getPhone:jest.fn().mockImplementation((function(){return Promise.resolve("123")}))})})),n.default.getUserPhone().then((function(e){expect(n.default.getPhoneSync()).toBe("123"),expect(e).toBe("123")}))}))})),describe("canModifyPhone test cases",(function(){test("it should return a rejected Promise if it fail to invoke api",(function(){var e={name:"mockErr"},o=n.default.__get__("API");n.default.__set__("API",t(t({},o),{},{post:jest.fn().mockImplementation((function(){return new Promise((function(t,n){return n(e)}))}))})),n.default.canModifyPhone().catch((function(t){expect(o.post).lastCalledWith("user/phone/inspect",{userId:"mockUserId"}),expect(t).toBe(e)}))})),test("it should return a rejected Promise if response error code is not OK",(function(){var e={errCode:-1},o=n.default.__get__("API");n.default.__set__("API",t(t({},o),{},{post:jest.fn().mockImplementation((function(){return new Promise((function(t){return t(e)}))}))})),n.default.canModifyPhone().catch((function(t){expect(o.post).lastCalledWith("user/phone/inspect",{userId:"mockUserId"}),expect(t).toBe(e)}))})),test("it should auth and send request to get user service info",(function(){var e={errCode:0,resData:["refuel","park"]},o=n.default.__get__("API");n.default.__set__("API",t(t({},o),{},{post:jest.fn().mockImplementation((function(){return new Promise((function(t){return t(e)}))}))})),n.default.canModifyPhone().then((function(t){expect(o.post).lastCalledWith("user/phone/inspect",{userId:"mockUserId"}),expect(t).toBe(e.resData)}))}))})),describe("setPhone test cases",(function(){test("it should throw Error if passed param is neither string nor number",(function(){expect((function(){return n.default.setPhone({})})).toThrow(/Illeagal data type to set phone number: /)})),test("it should set phone with the passed string type param",(function(){n.default.setPhone("123"),expect(n.default.getPhoneSync()).toBe("123")})),test("it should set phone with the passed number type param",(function(){n.default.setPhone(456),expect(n.default.getPhoneSync()).toBe(String(456))}))}))}));
},{isPage:false,isComponent:false,currentFile:'modules/account/logic/UserPhone.test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/acctinfo/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=u(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../@babel/runtime/helpers/createClass"),n=u(require("./Model"));function u(e){return e&&e.__esModule?e:{default:e}}var l=getApp({allowDefault:!0}).tms.getLogManager();exports.default=function(){return a((function e(){t(this,e)}),null,[{key:"getAcctList",value:(s=r(e.default.mark((function r(){var t,a,u,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=[],e.prev=1,e.next=4,n.default.queryAcctList();case 4:a=e.sent,u=a.vehicleList,t=u||[],e.next=13;break;case 9:e.prev=9,e.t0=e.catch(1),s={name:"getAcctList",err:e.t0},l.log(s);case 13:return e.abrupt("return",t);case 14:case"end":return e.stop()}}),r,null,[[1,9]])}))),function(){return s.apply(this,arguments)})},{key:"getUserProfile",value:(u=r(e.default.mark((function r(){var t,a,u,s,c,i,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t={},e.prev=1,e.next=4,n.default.queryUserProfile();case 4:a=e.sent,u=a.headImgUrl,s=a.nickname,c=a.phone,i=a.userId,t.headImgUrl=u,t.nickName=s,t.phone=c,t.userId=i,e.next=19;break;case 15:e.prev=15,e.t0=e.catch(1),o={name:"getUserProfile",err:e.t0},l.log(o);case 19:return e.abrupt("return",t);case 20:case"end":return e.stop()}}),r,null,[[1,15]])}))),function(){return u.apply(this,arguments)})},{key:"doUpdateUserProfile",value:function(e){return n.default.updateUserProfile(e)}},{key:"getIsUserDeleted",value:function(){return n.default.getIsUserDeleted()}}]);var u,s}();
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/acctinfo/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/acctinfo/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function r(){e(this,r)}return t(r,null,[{key:"doRequest",value:function(e,t,r){return getApp({allowDefault:!0}).tms.createRequest()[r](e,t).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryAcctList",value:function(){return r.doRequest("acct/getacctlist",{},"post")}},{key:"queryUserProfile",value:function(){return r.doRequest("user/getinfo",{},"post")}},{key:"updateUserProfile",value:function(e){return r.doRequest("user/info",e,"post")}},{key:"getIsUserDeleted",value:function(){return r.doRequest("acct/isuserdeleted ",{},"post")}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/acctinfo/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/authafterexpired/entity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),t=getApp({allowDefault:!0}),n=t.tms.createRequest(),o=function(){return r((function r(){e(this,r)}),null,[{key:"refreshAuth",value:function(e){if(!e||"string"!=typeof e)throw new Error("Invalid sceneId param ".concat(e));return n.post("user/account/refreshauth",{sceneId:e}).then((function(e){return 0===e.errCode?Promise.resolve(e.resData):Promise.reject(e)}))}},{key:"queryUserInfo",value:function(e){return n.post("account/getloginstatus",{wecarId:e}).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}},{key:"getUserId",value:function(){return t.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"logoutCar",value:function(e){return n.post("acct/logoutcar",{wecarId:e}).then((function(e){var r=e.errCode,t=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(t)})).catch((function(e){return Promise.reject(e)}))}}])}();o.ErrCode={MISMATCH_USERID:106,LINK_UNUSABLE:300};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/authafterexpired/entity.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/linkcar/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=l(require("../../../../../@babel/runtime/regenerator")),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/classCallCheck"),u=require("../../../../../@babel/runtime/helpers/createClass"),a=l(require("./Model")),o=l(require("../../../logic/Controller"));function l(e){return e&&e.__esModule?e:{default:e}}var c=exports.default=function(){function o(){n(this,o)}return u(o,null,[{key:"getUserId",value:function(){return a.default.queryUserId()}},{key:"formatAccountName",value:function(e){var t=e;return t?t.endsWith("账号")||(t="".concat(t,"账号")):t="车主账号",t}},{key:"getLinkStatus",value:function(e){return a.default.queryLinkStatus(e)}},{key:"preCheckWhenLink",value:function(e){return a.default.preCheckWhenLink(e)}},{key:"getUserInfo",value:(f=r(e.default.mark((function r(){var n,u,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={headImgUrl:"",nickname:"",phone:""},e.prev=1,e.next=4,o.getUserId();case 4:return u=e.sent,e.t0=t,e.t1=t({userId:u},n),e.next=9,a.default.queryUserInfo(u);case 9:e.t2=e.sent,n=(0,e.t0)(e.t1,e.t2),e.next=18;break;case 13:e.prev=13,e.t3=e.catch(1),l={name:"getUserInfo",param:{},err:e.t3},o.LOG.log(l),o.RTLOG.info(JSON.stringify(l));case 18:return e.abrupt("return",n);case 19:case"end":return e.stop()}}),r,null,[[1,13]])}))),function(){return f.apply(this,arguments)})},{key:"setUserInfo",value:(s=r(e.default.mark((function t(r,n){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",a.default.doSetUserInfo(r,n));case 1:case"end":return e.stop()}}),t)}))),function(e,t){return s.apply(this,arguments)})},{key:"getVerifyCode",value:function(e,t){return a.default.queryVerifyCode(e,t)}},{key:"getChannelConf",value:(c=r(e.default.mark((function t(r){var n,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,a.default.queryChannelConf(r);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),u={name:"getChannelConf",param:{wecarId:r},err:e.t0},o.LOG.log(u),o.RTLOG.info(JSON.stringify(u));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return c.apply(this,arguments)})},{key:"getLoginUserInfo",value:(l=r(e.default.mark((function t(r){var n,u,l,c,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={loginStatus:{},userInfo:{}},e.prev=1,e.next=4,a.default.queryLoginUserInfo(r);case 4:u=e.sent,l=u.loginStatus,c=u.userInfo,n.loginStatus=l,n.userInfo=c,e.next=16;break;case 11:e.prev=11,e.t0=e.catch(1),s={name:"getLoginUserInfo",param:{wecarId:r},err:e.t0},o.LOG.log(s),o.RTLOG.info(JSON.stringify(s));case 16:return e.abrupt("return",n);case 17:case"end":return e.stop()}}),t,null,[[1,11]])}))),function(e){return l.apply(this,arguments)})},{key:"loginCar",value:function(e,t){return a.default.doLoginCar(e,t)}},{key:"linkTspAcct",value:function(e,t,r,n){return a.default.linkTspAcct(e,t,r,n)}},{key:"getBmwLinkStatus",value:function(e){return a.default.getBmwLinkStatus(e)}},{key:"linkBmwAcct",value:function(e,t){return a.default.linkBmwAcct(e,t)}},{key:"logoutCar",value:function(e){return a.default.doLogoutCar(e)}}]);var l,c,s,f}();c.report=a.default.report,c.LOG=a.default.LOG,c.RTLOG=a.default.RTLOG,c.phoneCheck=o.default.phoneCheck;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/linkcar/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/linkcar/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),n=getApp({allowDefault:!0}),u=n.tms.createRequest(),o=exports.default=function(){function o(){t(this,o)}return r(o,null,[{key:"doRequest",value:function(t,r,n){return u[n](t,e({},r)).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryUserId",value:function(){return n.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"queryLinkStatus",value:function(e){return o.doRequest("account/getlinkstatus",{wecarId:e},"post")}},{key:"preCheckWhenLink",value:function(e){return o.doRequest("acct/precheckwhenlink",{wecarId:e},"post")}},{key:"queryUserInfo",value:function(e){return o.doRequest("user/getinfo",{searchUserId:e},"post")}},{key:"queryVerifyCode",value:function(e,t){return o.doRequest("acct/sendsms",{vUserId:t,wecarId:e},"post")}},{key:"queryLoginUserInfo",value:function(e){return o.doRequest("acct/loginuserinfo",{wecarId:e},"post")}},{key:"queryChannelConf",value:function(e){return o.doRequest("acct/channelconf",{wecarId:e},"post")}},{key:"doSetUserInfo",value:function(e,t){return o.doRequest("user/info",{nickName:e,avatarUrl:t},"post")}},{key:"doLoginCar",value:function(e,t){return o.doRequest("acct/logincar",{wecarId:e,sceneId:t},"post")}},{key:"linkTspAcct",value:function(e,t,r,n){return o.doRequest("acct/linkacct",{wecarId:e,smsCode:t,smsAuth:r,sceneId:n},"post")}},{key:"getBmwLinkStatus",value:function(e){return o.doRequest("acct/bmwlinkstate",{channel:e},"post")}},{key:"linkBmwAcct",value:function(e,t){return o.doRequest("acct/linkbmwacct",{channel:e,vuserid:t},"post")}},{key:"doLogoutCar",value:function(e){return o.doRequest("acct/logoutcar",{wecarId:e},"post")}}])}();o.LOG=n.tms.getLogManager(),o.RTLOG=n.tms.getRealtimeLogManager(),o.report=n.tms.getReporter().report;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/linkcar/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/logincar/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=s(require("../../../../../@babel/runtime/regenerator")),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../@babel/runtime/helpers/createClass"),u=s(require("./Model"));function s(e){return e&&e.__esModule?e:{default:e}}var o=exports.default=function(){function s(){n(this,s)}return a(s,null,[{key:"getUserId",value:function(){return u.default.queryUserId()}},{key:"getPhone",value:(g=t(r.default.mark((function e(){var t,n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t="",e.prev=1,e.next=4,u.default.queryPhone();case 4:n=e.sent,t=n.phoneno,e.next=13;break;case 8:e.prev=8,e.t0=e.catch(1),a={name:"getPhone",param:{},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 13:return e.abrupt("return",t);case 14:case"end":return e.stop()}}),e,null,[[1,8]])}))),function(){return g.apply(this,arguments)})},{key:"getUserInfo",value:(v=t(r.default.mark((function t(){var n,a,o;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n={headImgUrl:"",nickname:"",phone:""},r.prev=1,r.next=4,s.getUserId();case 4:return a=r.sent,r.t0=e,r.t1=e({userId:a},n),r.next=9,u.default.queryUserInfo(a);case 9:r.t2=r.sent,n=(0,r.t0)(r.t1,r.t2),r.next=18;break;case 13:r.prev=13,r.t3=r.catch(1),o={name:"getUserInfo",param:{},err:r.t3},s.RTLOG.info(JSON.stringify(o)),s.LOG.log(o);case 18:return r.abrupt("return",n);case 19:case"end":return r.stop()}}),t,null,[[1,13]])}))),function(){return v.apply(this,arguments)})},{key:"getVerifyCode",value:function(e,r){return u.default.queryVerifyCode(e,r)}},{key:"registerPhone",value:function(e,r,t){return u.default.doRegisterPhone(e,r,t)}},{key:"getTaiQualify",value:(d=t(r.default.mark((function e(){var t,n,a,o,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=!1,e.prev=1,n=wx.getStorageSync("taigift")||{},!((a=n.endTime)&&a>Date.now())){e.next=7;break}t=!0,e.next=11;break;case 7:return e.next=9,u.default.queryOrderCount();case 9:o=e.sent,t=o<=0;case 11:e.next=18;break;case 13:e.prev=13,e.t0=e.catch(1),c={name:"getChannelConf",param:{},err:e.t0},s.LOG.log(c),s.RTLOG.info(JSON.stringify(c));case 18:return e.abrupt("return",t);case 19:case"end":return e.stop()}}),e,null,[[1,13]])}))),function(){return d.apply(this,arguments)})},{key:"setPhone",value:function(e,r){return u.default.doSetPhone(e,r)}},{key:"getCarInfo",value:(p=t(r.default.mark((function e(t){var n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.queryCarInfo(t);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getCarInfo",param:{wecarId:t},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),e,null,[[1,7]])}))),function(e){return p.apply(this,arguments)})},{key:"getChannelConf",value:(i=t(r.default.mark((function e(t){var n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={},e.prev=1,e.next=4,u.default.queryChannelConf(t);case 4:n=e.sent,e.next=12;break;case 7:e.prev=7,e.t0=e.catch(1),a={name:"getChannelConf",param:{wecarId:t},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 12:return e.abrupt("return",n);case 13:case"end":return e.stop()}}),e,null,[[1,7]])}))),function(e){return i.apply(this,arguments)})},{key:"getSubscribeStatus",value:(l=t(r.default.mark((function e(){var t,n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=!1,e.prev=1,e.next=4,u.default.querySubscribeStatus();case 4:n=e.sent,t=n.followStatus,e.next=13;break;case 8:e.prev=8,e.t0=e.catch(1),a={name:"getSubscribeStatus",param:{},err:e.t0},s.LOG.log(a),s.RTLOG.info(JSON.stringify(a));case 13:return e.abrupt("return",t);case 14:case"end":return e.stop()}}),e,null,[[1,8]])}))),function(){return l.apply(this,arguments)})},{key:"getLoginUserInfo",value:(f=t(r.default.mark((function e(t){var n,a,o,c,f;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={loginStatus:{},userInfo:{}},e.prev=1,e.next=4,u.default.queryLoginUserInfo(t);case 4:a=e.sent,o=a.loginStatus,c=a.userInfo,n.loginStatus=o,n.userInfo=c,e.next=16;break;case 11:e.prev=11,e.t0=e.catch(1),f={name:"getSubscribeStatus",param:{wecarId:t},err:e.t0},s.LOG.log(f),s.RTLOG.info(JSON.stringify(f));case 16:return e.abrupt("return",n);case 17:case"end":return e.stop()}}),e,null,[[1,11]])}))),function(e){return f.apply(this,arguments)})},{key:"loginCar",value:function(e,r){return u.default.doLoginCar(e,r)}},{key:"setUserInfo",value:(c=t(r.default.mark((function e(t,n){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",u.default.doSetUserInfo(t,n));case 1:case"end":return e.stop()}}),e)}))),function(e,r){return c.apply(this,arguments)})},{key:"getCodeInfo",value:(o=t(r.default.mark((function e(t){var n,a,o,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={extraData:""},e.prev=1,e.next=4,u.default.doGetCodeInfo(t);case 4:a=e.sent,o=a.extraData,n.extraData=o,e.next=14;break;case 9:e.prev=9,e.t0=e.catch(1),c={name:"getCodeInfo",param:{sceneId:t},err:e.t0},s.LOG.log(c),s.RTLOG.info(JSON.stringify(c));case 14:return e.abrupt("return",n);case 15:case"end":return e.stop()}}),e,null,[[1,9]])}))),function(e){return o.apply(this,arguments)})}]);var o,c,f,l,i,p,d,v,g}();o.report=u.default.report,o.LOG=u.default.LOG,o.RTLOG=u.default.RTLOG;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/logincar/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/logincar/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass"),u=getApp({allowDefault:!0}),n={wxbd56b62a13d242d2:"wx8328f7e3b01ba169",wx735359beafd78b9f:"wx29d15d946a7f2351"}[u.tms.getEnvInfo().wxAppId],r=exports.default=function(){function r(){e(this,r)}return t(r,null,[{key:"doRequest",value:function(e,t,n){return u.tms.createRequest()[n](e,t).then((function(e){var t=e.errCode,u=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(u)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryUserId",value:function(){return u.tms.getLoginInfo().then((function(e){return e.userId}))}},{key:"queryPhone",value:function(){return r.doRequest("user/phone/fetch",{},"post")}},{key:"queryUserInfo",value:function(e){return r.doRequest("user/getinfo",{searchUserId:e},"post")}},{key:"queryVerifyCode",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=wx.getStorageSync("userInfo")||{};return r.doRequest("user/phone/authcode",{phone:e,checkUsed:!0,ticket:t.ticket,randstr:t.randstr,openId:u.openId},"post")}},{key:"doRegisterPhone",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";return r.doRequest("user/phone/regist",{isCipher:1,iv:t,phoneno:e,authcode:u},"post")}},{key:"querySubscribeStatus",value:function(){return r.doRequest("user/official/followstatus",{appId:n},"post")}},{key:"queryLoginUserInfo",value:function(e){return r.doRequest("acct/loginuserinfo",{wecarId:e},"post")}},{key:"queryChannelConf",value:function(e){return r.doRequest("acct/channelconf",{wecarId:e},"post")}},{key:"queryCarInfo",value:function(e){return r.doRequest("car/getbasicinfo",{wecarId:e},"post")}},{key:"doSetPhone",value:function(e,t){return r.doRequest("user/phone/modify",{phoneno:e,authcode:t},"post")}},{key:"doSetUserInfo",value:function(e,t){return r.doRequest("user/info",{nickName:e,avatarUrl:t},"post")}},{key:"queryOrderCount",value:function(){return r.doRequest("user/order/countv2",{types:[{bussClassify:1,status:[3,5,6,7,8,9,11,21,22]},{bussClassify:3,status:[3,5,6,7,8,11,31,32,34]},{bussClassify:6,status:[3,5,6,7,8]},{bussClassify:7,status:[3,5]},{bussClassify:9,status:[3,5,6,7,8,11]},{bussClassify:12,status:[1,2,3,5,21,22]},{bussClassify:53,status:[1,2,3,5,6,7,8,9,11,31]}]},"get").then((function(e){return((null==e?void 0:e.count)||[]).reduce((function(e,t){return{count:e.count+t.count}}),{count:0}).count}))}},{key:"doLoginCar",value:function(e,t){return r.doRequest("acct/logincar",{wecarId:e,sceneId:t},"post")}},{key:"doGetCodeInfo",value:function(e){return r.doRequest("acct/getcodeinfo",{sceneId:e},"post")}}])}();r.LOG=u.tms.getLogManager(),r.RTLOG=u.tms.getRealtimeLogManager(),r.report=u.tms.getReporter().report;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/logincar/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/logoffstatus/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e,t=require("../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../@babel/runtime/helpers/createClass"),l=(e=require("./Model"))&&e.__esModule?e:{default:e};getApp({allowDefault:!0}).tms.getLogManager(),exports.default=function(){return r((function e(){t(this,e)}),null,[{key:"getIsUserDeleted",value:function(){return l.default.getIsUserDeleted()}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/logoffstatus/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/logoffstatus/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass");exports.default=function(){function r(){e(this,r)}return t(r,null,[{key:"doRequest",value:function(e,t,r){return getApp({allowDefault:!0}).tms.createRequest()[r](e,t).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"getIsUserDeleted",value:function(){return r.doRequest("acct/isuserdeleted ",{},"post")}}])}();
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/logoffstatus/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/phoneauth/logic/Controller.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=o(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../../../@babel/runtime/helpers/createClass"),u=o(require("./Model"));function o(e){return e&&e.__esModule?e:{default:e}}var s=exports.default=function(){function o(){n(this,o)}return a(o,null,[{key:"getUserInfo",value:(c=t(e.default.mark((function t(){var n,a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={headImgUrl:"",nickname:"",phone:""},e.prev=1,e.t0=r,e.t1=r({},n),e.next=6,u.default.queryUserInfo();case 6:e.t2=e.sent,n=(0,e.t0)(e.t1,e.t2),e.next=14;break;case 10:e.prev=10,e.t3=e.catch(1),a={name:"getUserInfo",param:{},err:e.t3},o.LOG.log(a);case 14:return e.abrupt("return",n);case 15:case"end":return e.stop()}}),t,null,[[1,10]])}))),function(){return c.apply(this,arguments)})},{key:"setPhone",value:function(e,r){return u.default.doSetPhone(e,r)}},{key:"getVerifyCode",value:function(e,r){return u.default.queryVerifyCode(e,r)}},{key:"registerPhone",value:function(e,r,t){return u.default.doRegisterPhone(e,r,t)}},{key:"notifyPhoneChange",value:(l=t(e.default.mark((function r(t,n,a,s){var l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,u.default.doNotifyPhoneChange(t,n,a,s);case 3:e.next=9;break;case 5:e.prev=5,e.t0=e.catch(0),l={name:"notifyPhoneChange",param:{scene:t,wecarId:n,packageName:a},err:e.t0},o.LOG.log(l);case 9:case"end":return e.stop()}}),r,null,[[0,5]])}))),function(e,r,t,n){return l.apply(this,arguments)})},{key:"getLoginUserInfo",value:(s=t(e.default.mark((function r(t){var n,a,s,l,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={loginStatus:{},userInfo:{}},e.prev=1,e.next=4,u.default.queryLoginUserInfo(t);case 4:a=e.sent,s=a.loginStatus,l=a.userInfo,n.loginStatus=s,n.userInfo=l,e.next=15;break;case 11:e.prev=11,e.t0=e.catch(1),c={name:"getSubscribeStatus",param:{wecarId:t},err:e.t0},o.LOG.log(c);case 15:return e.abrupt("return",n);case 16:case"end":return e.stop()}}),r,null,[[1,11]])}))),function(e){return s.apply(this,arguments)})}]);var s,l,c}();s.report=u.default.report,s.LOG=u.default.LOG;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/phoneauth/logic/Controller.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/pages/phoneauth/logic/Model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass"),r=getApp({allowDefault:!0}),o=exports.default=function(){function o(){e(this,o)}return t(o,null,[{key:"doRequest",value:function(e,t,o){return r.tms.createRequest()[o](e,t).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))}},{key:"queryUserInfo",value:function(){return o.doRequest("user/getinfo",{},"post")}},{key:"queryVerifyCode",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=wx.getStorageSync("userInfo")||{};return o.doRequest("user/phone/authcode",{phone:e,checkUsed:!0,ticket:t.ticket,randstr:t.randstr,openId:r.openId},"post")}},{key:"doRegisterPhone",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";return o.doRequest("user/phone/regist",{isCipher:1,iv:t,phoneno:e,authcode:r},"post")}},{key:"doNotifyPhoneChange",value:function(e,t,r,n){return o.doRequest("acct/notifyphonechange",{sceneId:e,wecarId:t,packageName:r,state:n},"post")}},{key:"queryLoginUserInfo",value:function(e){return o.doRequest("acct/loginuserinfo",{wecarId:e},"post")}},{key:"doSetPhone",value:function(e,t){return o.doRequest("user/phone/modify",{phoneno:e,authcode:t},"post")}}])}();o.LOG=r.tms.getLogManager(),o.report=r.tms.getReporter().report;
},{isPage:false,isComponent:false,currentFile:'modules/account/pages/phoneauth/logic/Model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("modules/account/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={throttle:function(t,l){null!=l&&null!=l||(l=1500);var n=null;return function(){var u=+new Date;(u-n>l||!n)&&(n=u,t.apply(this,arguments))}}};
},{isPage:false,isComponent:false,currentFile:'modules/account/utils/util.js'});$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'info'])
Z([[7],[3,'logo']])
Z([[7],[3,'title']])
Z([[7],[3,'handBindDisplay']])
Z([1,true])
Z([3,'返回使用微信绑定'])
Z([3,'useWeChat'])
Z([3,'bindPhoneSuccess'])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./modules/account/components/bind-phone/bind-phone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
var cF=_mz(z,'comp-hand-bind-phone',['backLinkEnabled',4,'backLinkText',1,'bind:back-pressed',2,'bind:bind-phone-success',3,'logo',4],[],e,s,gg)
_(oB,cF)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/components/bind-phone/bind-phone.wxml'] = [$gwx0_XC_0, './modules/account/components/bind-phone/bind-phone.wxml'];else __wxAppCode__['modules/account/components/bind-phone/bind-phone.wxml'] = $gwx0_XC_0( './modules/account/components/bind-phone/bind-phone.wxml' );
	;__wxRoute = "modules/account/components/bind-phone/bind-phone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/components/bind-phone/bind-phone.js";define("modules/account/components/bind-phone/bind-phone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=t(require("../../logic/UserPhone")),n=t(require("./BindPhoneReporter"));function t(e){return e&&e.__esModule?e:{default:e}}Component({properties:{title:{type:String},desc:{type:String},logo:{type:String}},data:{handBindDisplay:!1},methods:{bindPhoneSuccess:function(){this.triggerEvent("bind-phone-success")},getPhoneNumber:function(t){var i=this,o=t.detail;o.encryptedData?e.default.registerPhone(o.encryptedData,!0,o.iv).then((function(){wx.showToast({title:"绑定手机号成功",duration:2e3}),n.default.report(n.default.actionEvents.WX),i.bindPhoneSuccess()})).catch((function(e){var n=e&&e.errMsg;wx.showToast({title:n||"绑定失败",icon:"none"})})):this.showModel("检测到您未授权获取手机号权限。您还可以手动绑定手机号")},showModel:function(e){var n=this;wx.showModal({content:e,showCancel:!0,cancelText:"不了",confirmText:"手动绑定",success:function(e){e.confirm&&n.handBind()}})},handBind:function(){this.setData({handBindDisplay:!0})},useWeChat:function(){this.setData({handBindDisplay:!1})}},tmsAutoReport:!0,tmsReportEvents:[{name:"getPhoneNumber",type:"bind:getphonenumber"},{name:"handBind",type:"bind:tap"},{name:"bindPhoneSuccess",type:"bind:bind-phone-success"},{name:"useWeChat",type:"bind:back-pressed"}],tmsComponentName:"bind-phone"});
},{isPage:false,isComponent:true,currentFile:'modules/account/components/bind-phone/bind-phone.js'});require("modules/account/components/bind-phone/bind-phone.js");$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_1 || [];
function gz$gwx0_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'captcha'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./modules/account/components/custom-captcha/custom-captcha.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
var oH=_n('captcha')
_rz(z,oH,'id',0,e,s,gg)
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/components/custom-captcha/custom-captcha.wxml'] = [$gwx0_XC_1, './modules/account/components/custom-captcha/custom-captcha.wxml'];else __wxAppCode__['modules/account/components/custom-captcha/custom-captcha.wxml'] = $gwx0_XC_1( './modules/account/components/custom-captcha/custom-captcha.wxml' );
	;__wxRoute = "modules/account/components/custom-captcha/custom-captcha";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/components/custom-captcha/custom-captcha.js";define("modules/account/components/custom-captcha/custom-captcha.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{},data:{},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{getCaptcha:function(t){new(this.selectComponent("#captcha"))((function(e){console.log("captcha",e);var o=e.ret,n=e.errorMessage;3!==o?0===o&&t&&"function"==typeof t&&t(e):wx.showToast({title:n||"验证失败"})})).show()}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"custom-captcha"});
},{isPage:false,isComponent:true,currentFile:'modules/account/components/custom-captcha/custom-captcha.js'});require("modules/account/components/custom-captcha/custom-captcha.js");$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_2 || [];
function gz$gwx0_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hand-bind-phone'])
Z([[7],[3,'logo']])
Z([[7],[3,'showClearBtn']])
Z([[7],[3,'backLinkEnabled']])
Z([3,'customCaptcha'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./modules/account/components/hand-bind-phone/hand-bind-phone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
var oJ=_n('view')
_rz(z,oJ,'class',0,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,1,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,2,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,3,e,s,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(r,oJ)
var eN=_n('custom-captcha')
_rz(z,eN,'id',4,e,s,gg)
_(r,eN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/components/hand-bind-phone/hand-bind-phone.wxml'] = [$gwx0_XC_2, './modules/account/components/hand-bind-phone/hand-bind-phone.wxml'];else __wxAppCode__['modules/account/components/hand-bind-phone/hand-bind-phone.wxml'] = $gwx0_XC_2( './modules/account/components/hand-bind-phone/hand-bind-phone.wxml' );
	;__wxRoute = "modules/account/components/hand-bind-phone/hand-bind-phone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/components/hand-bind-phone/hand-bind-phone.js";define("modules/account/components/hand-bind-phone/hand-bind-phone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=n(require("../../logic/UserPhone")),e=n(require("../bind-phone/BindPhoneReporter"));function n(t){return t&&t.__esModule?t:{default:t}}var a=getApp({allowDefault:!0});Component({properties:{backLinkEnabled:{type:Boolean},backLinkText:{type:String,value:"返回"},logo:{type:String,value:""}},data:{phoneInput:"",codeInput:"",showClearBtn:!1,gainCodeBtn:!1,submitBtn:!1,gainCodeBtnText:"获取验证码",submitFlag:!1,userInputObj:{phoneno:"",authcode:""}},methods:{submitInfo:function(){var n=this,a=this.data;if(a.submitBtn){if(a.submitFlag)return;this.setData({submitFlag:!0,submitBtn:!1});var i=this.data.userInputObj,s=i.phoneno,o=i.authcode;t.default.registerPhone(s,!1,"",o).then((function(){e.default.report(e.default.actionEvents.user),n.bindSuccess()})).catch((function(t){wx.showToast({title:t&&t.errMsg||"绑定失败",icon:"none"}),n.setData({submitFlag:!1,submitBtn:!0})}))}},bindSuccess:function(){this.triggerEvent("bind-phone-success")},onBackLinkPressed:function(){this.triggerEvent("back-pressed")},userInputCheck:function(){var t=this.data.userInputObj,e=t.phoneno,n=t.authcode;this.setData({submitBtn:a.tms.isValidPhone(e)&&a.tms.isValidAuthCode(n)})},bindPhoneInput:function(t){var e=t.detail.value,n=e.length,i=this.data.showClearBtn;if(this.setData({"userInputObj.phoneno":e}),this.userInputCheck(),n>0&&n<11)i||this.setData({showClearBtn:!0}),this.data.gainCodeBtn&&this.setData({gainCodeBtn:!1});else if(11===n){a.tms.isValidPhone(e)&&this.setData({phoneInput:e,gainCodeBtn:!0})}else i&&this.setData({showClearBtn:!1})},bindCodeInput:function(t){var e=t.detail.value;this.setData({"userInputObj.authcode":e}),this.userInputCheck()},clearInput:function(){this.setData({phoneInput:"",codeInput:"",gainCodeBtn:!1,submitBtn:!1,showClearBtn:!1}),this.setData({userInputObj:{phoneno:"",authcode:""}})},getCodeTap:function(){var e=this;if(this.data.gainCodeBtn){if(this.timer)return;this.selectComponent("#customCaptcha").getCaptcha((function(n){e.timer=!0,t.default.getVerifyCode(e.data.userInputObj.phoneno,n).then((function(){wx.showToast({title:"验证码已发送",mask:!0});var t=60;e.setData({gainCodeBtnText:"".concat(t," s")}),e.timer=setInterval((function(){(t-=1)?e.setData({gainCodeBtnText:"".concat(t," s")}):e.clearTimer()}),1e3)})).catch((function(t){var n=t&&t.errMsg||"获取验证码失败";wx.showToast({title:n,icon:"none"}),e.timer=null}))}))}},clearTimer:function(){this.setData({gainCodeBtnText:"重新获取"}),clearInterval(this.timer),this.timer=null}},tmsAutoReport:!0,tmsReportEvents:[{name:"bindPhoneInput",type:"bind:input"},{name:"clearInput",type:"bind:tap"},{name:"bindCodeInput",type:"bind:input"},{name:"getCodeTap",type:"bind:tap"},{name:"onBackLinkPressed",type:"bind:tap"},{name:"submitInfo",type:"bind:tap"}],tmsComponentName:"hand-bind-phone"});
},{isPage:false,isComponent:true,currentFile:'modules/account/components/hand-bind-phone/hand-bind-phone.js'});require("modules/account/components/hand-bind-phone/hand-bind-phone.js");$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_3 || [];
function gz$gwx0_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'ready']])
Z([3,'onReportPageTouch'])
Z([3,'user-info'])
Z([3,'item'])
Z([[7],[3,'enableGetUserprofile']])
Z([3,'avatar'])
Z([3,'profile-avatar'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z(z[3])
Z(z[4])
Z([3,'content'])
Z([3,'profile-name'])
Z(z[7])
Z([3,'userNickName'])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'validAcctList']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'invalidAcctList']],[3,'length']],[1,0]]])
Z(z[15])
Z([3,'账号已注销'])
Z(z[7])
Z([3,'0'])
Z([[7],[3,'modalShow']])
Z([[7],[3,'showScan']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./modules/account/pages/acctinfo/acctinfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var cT=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var hU=_n('view')
_rz(z,hU,'class',3,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,4,e,s,gg)){oV.wxVkey=1
}
else{oV.wxVkey=2
var cW=_mz(z,'tms-user-profile',['class',5,'id',1,'readOnly',2,'type',3],[],e,s,gg)
_(oV,cW)
}
oV.wxXCkey=1
oV.wxXCkey=3
_(cT,hU)
var oX=_n('view')
_rz(z,oX,'class',9,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,10,e,s,gg)){lY.wxVkey=1
}
else{lY.wxVkey=2
var aZ=_mz(z,'tms-user-profile',['class',11,'id',1,'readOnly',2,'type',3],[],e,s,gg)
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
_(cT,oX)
_(oP,cT)
var xQ=_v()
_(oP,xQ)
if(_oz(z,15,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,16,e,s,gg)){oR.wxVkey=1
}
var t1=_mz(z,'tms-dialog',['content',17,'customConfirm',1,'duration',2,'show',3],[],e,s,gg)
_(oP,t1)
var fS=_v()
_(oP,fS)
if(_oz(z,21,e,s,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
}
var e2=_n('protocol-modal')
_(r,e2)
oP.wxXCkey=1
oP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/acctinfo/acctinfo.wxml'] = [$gwx0_XC_3, './modules/account/pages/acctinfo/acctinfo.wxml'];else __wxAppCode__['modules/account/pages/acctinfo/acctinfo.wxml'] = $gwx0_XC_3( './modules/account/pages/acctinfo/acctinfo.wxml' );
	;__wxRoute = "modules/account/pages/acctinfo/acctinfo";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/acctinfo/acctinfo.js";define("modules/account/pages/acctinfo/acctinfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var t=r(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("./logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}var o=getApp({allowDefault:!0});Page({data:{enableGetUserprofile:o.globalData.enableGetUserprofile,acctList:[],invalidAcctList:[],phone:"",headImgUrl:"",nickName:"",userId:"",showScan:!1,ready:!1,modalShow:!1},onLoadOptions:{},isOpenLogoutProgram:!1,onLoad:function(e){var a=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:console.log("acctinfo options",e),a.onLoadOptions=e,a.checkLogoutStatus();case 3:case"end":return t.stop()}}),n)})))()},asyncSetData:function(e){var t=this;return new Promise((function(n){return t.setData(e,n)}))},onShow:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.isOpenLogoutProgram){t.next=5;break}e.isOpenLogoutProgram=!1,e.checkLogoutStatus(),t.next=12;break;case 5:return wx.showLoading({mask:!0}),t.next=8,Promise.all([e.renderScanConfig(),e.renderUserProfile(),e.renderAcctList()]);case 8:return"carAppDeleteUserAccount"===e.onLoadOptions.from&&e.checkIsSameUser(e.onLoadOptions),t.next=11,e.asyncSetData({ready:!0});case 11:wx.hideLoading();case 12:case"end":return t.stop()}}),n)})))()},checkLogoutStatus:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getIsUserDeleted();case 2:t.sent.deleted&&e.setData({modalShow:!0});case 4:case"end":return t.stop()}}),n)})))()},updateAvatar:function(e){var a=this;return n(t.default.mark((function n(){var r,c,s,u,i,l,d;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("updateAvatar",e),r=e.detail.avatarUrl,t.next=4,o.tms.createRequest().upload("user/uploadavatar",r,{});case 4:c=t.sent,s=c.errCode,u=c.resData,i=c.errMsg,l=null==u?void 0:u.nickname,d=null==u?void 0:u.headImgUrl,0===s?(wx.showToast({icon:"success",title:"更新成功"}),a.selectComponent("#profile-avatar").uploadInfo({userNickName:l,userAvatarUrl:d})):wx.showToast({icon:"none",title:i||"更新失败"});case 11:case"end":return t.stop()}}),n)})))()},updateName:function(){this.selectComponent("#profile-name").setData({showNickNameInput:!0})},updateUserProfile:function(){var e,r=this;wx.getUserProfile({desc:"为向您提供更好的服务",complete:(e=n(t.default.mark((function e(n){var o;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=n.userInfo){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,a.default.doUpdateUserProfile(o);case 5:return e.next=7,r.renderUserProfile();case 7:case"end":return e.stop()}}),e)}))),function(t){return e.apply(this,arguments)})})},renderAcctList:function(){var e=this;return n(t.default.mark((function n(){var r;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getAcctList();case 2:return r=t.sent,t.next=5,e.asyncSetData({validAcctList:r.filter((function(e){var t=e.linkStatus;return[0,1].includes(t)})).filter((function(e){return!!e.displayOnMp})),invalidAcctList:r.filter((function(e){var t=e.linkStatus;return[2,3,4].includes(t)})).filter((function(e){return!!e.displayOnMp}))});case 5:case"end":return t.stop()}}),n)})))()},renderUserProfile:function(){var e=this;return n(t.default.mark((function n(){var r,o,c,s,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getUserProfile();case 2:return r=t.sent,o=r.headImgUrl,c=r.nickName,s=r.phone,u=r.userId,t.next=9,e.asyncSetData({phone:s,headImgUrl:o,nickName:c,userId:u});case 9:case"end":return t.stop()}}),n)})))()},editPhone:function(){wx.navigateTo({url:"/modules/account/pages/updatephone/updatephone"})},onAcctItemTap:function(t){var n=t.currentTarget.dataset.item,a=n.linkStatus,r=n.carInfoList,o=void 0===r?[]:r,c=n.vName,s=void 0===c?"":c,u=n.vehicleName,i=void 0===u?"":u;if(2!==a)if(3!==a)if(4!==a)if(o.length<2){var l=e(o,1)[0],d=void 0===l?{}:l,f=d.vPhone,p=void 0===f?"":f,m=d.wecarId,v=void 0===m?"":m,h=d.vUserId,g=void 0===h?"":h;if(1===a)return void wx.navigateTo({url:"/modules/account/pages/unlink/unlink?from=acctInfo&vPhone=".concat(p,"&vName=").concat(s)});if(0===a)return void wx.navigateTo({url:"/modules/account/pages/link/link?from=acctInfo&wecarId=".concat(v,"&vPhone=").concat(p,"&vUserId=").concat(g)})}else wx.navigateTo({url:"/modules/account/pages/acctselect/acctselect?from=acctInfo&carInfoList=".concat(JSON.stringify(o),"&vName=").concat(s,"&vehicleName=").concat(i)});else wx.navigateTo({url:"/modules/account/pages/showresult/showresult?title=账号关联&text=该车辆暂不支持手机端与车厂账号关联&content=您可在车机端个人中心进行关联"});else wx.navigateTo({url:"/modules/account/pages/showresult/showresult?title=账号关联&text=该车辆未登录".concat(i,"账号&content=您可在车机端用户中心登录车厂账号后发起关联")});else wx.navigateTo({url:"/modules/account/pages/showresult/showresult?title=账号关联&text=该车厂账号已被其他用户关联&content=可在车机端个人中心解除关联"})},renderScanConfig:function(){var e=this;return n(t.default.mark((function n(){var a,r,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=!1,t.prev=1,t.next=4,o.tms.getConfig("/mycar/tools/scan");case 4:r=t.sent,c=r.showScan,a=c,t.next=12;break;case 9:t.prev=9,t.t0=t.catch(1),a=!1;case 12:e.setData({showScan:a});case 13:case"end":return t.stop()}}),n,null,[[1,9]])})))()},openLogoutProgram:function(){wx.navigateTo({url:"/modules/account/pages/logoff/logoff"})},checkIsSameUser:function(e){(e.userid||e.carUserId)!==this.data.userId&&wx.redirectTo({url:"/modules/account/pages/logouterror/logouterror"})},scanCode:function(){wx.scanCode({success:function(e){return wx.reLaunch({url:"/".concat(e.path)})}})},tmsAutoReport:!0,tmsReportEvents:[{name:"updateUserProfile",type:"bind:tap"},{name:"updateAvatar",type:"bind:chooseavatar"},{name:"updateName",type:"bind:tap"},{name:"editPhone",type:"bind:tap"},{name:"onAcctItemTap",type:"bind:tap"},{name:"openLogoutProgram",type:"bind:tap"},{name:"scanCode",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/acctinfo/acctinfo.js'});require("modules/account/pages/acctinfo/acctinfo.js");$gwx0_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_4 || [];
function gz$gwx0_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_4=true;
var x=['./modules/account/pages/acctselect/acctselect.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/acctselect/acctselect.wxml'] = [$gwx0_XC_4, './modules/account/pages/acctselect/acctselect.wxml'];else __wxAppCode__['modules/account/pages/acctselect/acctselect.wxml'] = $gwx0_XC_4( './modules/account/pages/acctselect/acctselect.wxml' );
	;__wxRoute = "modules/account/pages/acctselect/acctselect";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/acctselect/acctselect.js";define("modules/account/pages/acctselect/acctselect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{carInfoList:[],vName:""},onLoadOptions:{},onLoad:function(t){this.onLoadOptions=t;var e=t.vName,a=t.vehicleName,c=t.carInfoList;this.setData({carInfoList:JSON.parse(c),vName:e,vehicleName:a})},onAcctSelect:function(t){var e=t.currentTarget.dataset.item,a=e.wecarId,c=e.vPhone,o=e.vUserId;wx.redirectTo({url:"/modules/account/pages/link/link?from=acctInfo&wecarId=".concat(a,"&vPhone=").concat(c,"&vUserId=").concat(o)})},tmsAutoReport:!0,tmsReportEvents:[{name:"onAcctSelect",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/acctselect/acctselect.js'});require("modules/account/pages/acctselect/acctselect.js");$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'==='],[[7],[3,'currentStatus']],[[6],[[7],[3,'status']],[3,'success']]])
Z([3,'onReportPageTouch'])
Z([3,'result'])
Z([3,'icon'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z([3,'title'])
Z(z[5])
Z([3,'userNickName'])
Z([[2,'==='],[[7],[3,'currentStatus']],[[6],[[7],[3,'status']],[3,'mismatchUser']]])
Z([[2,'==='],[[7],[3,'newCodeVersion']],[1,'0']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./modules/account/pages/authafterexpired/authafterexpired.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
var x5=_v()
_(r,x5)
if(_oz(z,0,e,s,gg)){x5.wxVkey=1
var o6=_v()
_(x5,o6)
if(_oz(z,1,e,s,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['bind:touchstart',2,'class',1],[],e,s,gg)
var c8=_mz(z,'tms-user-profile',['class',4,'readOnly',1,'type',2],[],e,s,gg)
_(f7,c8)
var h9=_mz(z,'tms-user-profile',['class',7,'readOnly',1,'type',2],[],e,s,gg)
_(f7,h9)
_(o6,f7)
}
else if(_oz(z,10,e,s,gg)){o6.wxVkey=2
var o0=_v()
_(o6,o0)
if(_oz(z,11,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
}
else{o6.wxVkey=3
}
o6.wxXCkey=1
o6.wxXCkey=3
}
x5.wxXCkey=1
x5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/authafterexpired/authafterexpired.wxml'] = [$gwx0_XC_5, './modules/account/pages/authafterexpired/authafterexpired.wxml'];else __wxAppCode__['modules/account/pages/authafterexpired/authafterexpired.wxml'] = $gwx0_XC_5( './modules/account/pages/authafterexpired/authafterexpired.wxml' );
	;__wxRoute = "modules/account/pages/authafterexpired/authafterexpired";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/authafterexpired/authafterexpired.js";define("modules/account/pages/authafterexpired/authafterexpired.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("./entity"));function n(e){return e&&e.__esModule?e:{default:e}}var a=getApp({allowDefault:!0}).tms.getLogManager(),s={success:"success",mismatchUser:"mismatchUser",error:"error"},u=t.default.ErrCode;Page({data:{loading:!0,status:s,currentStatus:"",avatar:"",nickname:"",errMsg:"",loginUserInfo:{}},onLoadOptions:{},onLoad:function(n){var a=this;return r(e.default.mark((function r(){var u,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.onLoadOptions=n,n.scene&&n.wecarid){e.next=5;break}return e.next=4,a.asyncSetData({loading:!1,currentStatus:s.error,errMsg:"参数不完整"});case 4:return e.abrupt("return");case 5:return wx.showLoading({title:"加载中..."}),e.next=8,a.renderLoginUserInfo();case 8:return e.next=10,t.default.getUserId();case 10:if(u=e.sent,c=a.data.loginUserInfo.userId){e.next=17;break}return wx.hideLoading(),e.next=16,a.asyncSetData({loading:!1,currentStatus:s.error,errMsg:"请先在车机登录"});case 16:return e.abrupt("return");case 17:if(u===c){e.next=22;break}return wx.hideLoading(),e.next=21,a.asyncSetData({loading:!1,currentStatus:s.mismatchUser});case 21:return e.abrupt("return");case 22:return e.next=24,a.refreshAuth();case 24:wx.hideLoading();case 25:case"end":return e.stop()}}),r)})))()},asyncSetData:function(t){var n=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){return n.setData(t,e)})));case 1:case"end":return e.stop()}}),r)})))()},renderLoginUserInfo:function(){var n=this;return r(e.default.mark((function r(){var a,s,u,c,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions,s=a.newCodeVersion,u=a.wecarid,e.next=3,t.default.queryUserInfo(u);case 3:return c=e.sent,o=c.loginUser,e.next=7,n.asyncSetData({loginUserInfo:o,newCodeVersion:s});case 7:case"end":return e.stop()}}),r)})))()},refreshAuth:function(){var n=this;return r(e.default.mark((function r(){var c,o,i,d,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=n.onLoadOptions.scene,e.prev=1,e.next=4,t.default.refreshAuth(c);case 4:return e.next=6,n.asyncSetData({loading:!1,currentStatus:s.success});case 6:e.next=25;break;case 8:if(e.prev=8,e.t0=e.catch(1),o=e.t0||{},i=o.errCode,d=o.resData,i!==u.MISMATCH_USERID){e.next=17;break}return f=(null==d?void 0:d.userInfo)||{},e.next=15,n.asyncSetData({loading:!1,currentStatus:s.mismatchUser,avatar:f.avatar||"",nickname:f.nickname||""});case 15:e.next=25;break;case 17:if(i!==u.LINK_UNUSABLE){e.next=22;break}return e.next=20,n.asyncSetData({loading:!1,currentStatus:s.error,errMsg:"二维码已过期，请点击车机端二维码重新获取"});case 20:e.next=25;break;case 22:return a.error("发起重新授权失败：".concat(JSON.stringify(e.t0))),e.next=25,n.asyncSetData({loading:!1,currentStatus:s.error,errMsg:"未知错误"});case 25:case"end":return e.stop()}}),r,null,[[1,8]])})))()},switchLoginUser:function(){var n=this;return r(e.default.mark((function r(){var a,s,u,c,o,i,d,f,l,g,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions,s=a.wecarid,u=void 0===s?"":s,c=a.scene,o=void 0===c?"":c,i=a.sceneType,d=void 0===i?"":i,f=a.ver,l=void 0===f?"":f,g=a.extraData,p=void 0===g?"":g,e.next=3,t.default.logoutCar(u);case 3:wx.reLaunch({url:"/modules/account/pages/login/login?wecarId=".concat(u,"&loginCode=").concat(o,"&sceneType=").concat(d,"&ver=").concat(l,"&extraData=").concat(p)});case 4:case"end":return e.stop()}}),r)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"switchLoginUser",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/authafterexpired/authafterexpired.js'});require("modules/account/pages/authafterexpired/authafterexpired.js");$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'bindPhoneSuccess'])
Z([[7],[3,'desc']])
Z([[7],[3,'logo']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./modules/account/pages/bindphone/bindphone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_mz(z,'comp-bind-phone',['bind:bind-phone-success',1,'desc',1,'logo',2,'title',3],[],e,s,gg)
_(oBB,lCB)
}
oBB.wxXCkey=1
oBB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/bindphone/bindphone.wxml'] = [$gwx0_XC_6, './modules/account/pages/bindphone/bindphone.wxml'];else __wxAppCode__['modules/account/pages/bindphone/bindphone.wxml'] = $gwx0_XC_6( './modules/account/pages/bindphone/bindphone.wxml' );
	;__wxRoute = "modules/account/pages/bindphone/bindphone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/bindphone/bindphone.js";define("modules/account/pages/bindphone/bindphone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../logic/Controller"))&&e.__esModule?e:{default:e};Page({data:{target:"/modules/car/index/index",loading:!0,title:"",desc:"完成手机号验证后，即可开启您的“腾讯车联”服务",logo:"http://3gimg.qq.com/pcmap/tx_mycar/icon/tai_logo.png"},onLoad:function(e){var a=this;t.default.checkAndUpdateUserInfo(),wx.showNavigationBarLoading(),null!=e&&e.target&&this.setData({target:decodeURIComponent(e.target)}),t.default.getCurrentCar().then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.logo_url,n=e.channel,o={loading:!1};"526747"===n&&(o=Object.assign(o,{title:"登录成功",desc:"完成手机号验证后，即可开启您专属的BMW智慧停车支付服务",logo:t})),a.setData(o),wx.hideNavigationBarLoading()}))},bindPhoneSuccess:function(){wx.reLaunch({url:this.data.target||"/modules/car/index/index"})},tmsAutoReport:!0,tmsReportEvents:[{name:"bindPhoneSuccess",type:"bind:bind-phone-success"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/bindphone/bindphone.js'});require("modules/account/pages/bindphone/bindphone.js");$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'phoneFlag']],[3,'flag']]],[[6],[[7],[3,'phoneFlag']],[3,'linkCode']]])
Z([[7],[3,'showSkip']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./modules/account/pages/link/link.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
var eFB=_v()
_(tEB,eFB)
if(_oz(z,1,e,s,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var bGB=_v()
_(eFB,bGB)
if(_oz(z,2,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
}
eFB.wxXCkey=1
}
tEB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/link/link.wxml'] = [$gwx0_XC_7, './modules/account/pages/link/link.wxml'];else __wxAppCode__['modules/account/pages/link/link.wxml'] = $gwx0_XC_7( './modules/account/pages/link/link.wxml' );
	;__wxRoute = "modules/account/pages/link/link";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/link/link.js";define("modules/account/pages/link/link.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/slicedToArray"),n=o(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}var c=getApp({allowDefault:!0}),i=c.tms.getLogManager(),s=r.default.hidePhoneCenter,u=r.default.ErrCodes,d=r.default.LinkAccountReporter.actionEvents,l="监测到当前车辆已登录车厂账号，通过短信验证后即可关联成功";Page({data:{loading:!0,homePage:"/modules/car/index/index",isIpx:c.tms.isIPX(),phone:"",code:"",codeBtnText:"获取验证码",getCodeEnabled:!1,linkAccountEnabled:!1,showSkip:!0,title:"账号关联",tip:l,btnText:"确认关联"},onLoadOptions:{},getCodeTimer:null,vAccountId:"",isLinking:!1,onLoad:function(e){var t=this;return a(n.default.mark((function a(){var o,c,i,s,u,d,f,h;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(wx.showLoading({mask:!0}),o=e.from,c=e.wecarId,i=e.vUserId,s=e.sceneType,u=e.vPhone,t.onLoadOptions=e,t.vAccountId=i,d="templateMsg"===o,f="login"===o,h="3"===s,t.setData({showSkip:d||f&&"3"!==s,title:h?"账号登录":"账号关联",tip:h?"监测到当前车辆已登录车厂账号，通过短信验证后即可登录腾讯车联账号并关联成功":l,btnText:h?"确认登录":"确认关联"}),"acctInfo"!==o||!u||!t.isValidPhoneNumber(u)){n.next=12;break}t.setData({phone:u,getCodeEnabled:!0,loading:!1}),n.next=14;break;case 12:return n.next=14,t.renderLinkStatusWithWecarId();case 14:wx.hideLoading(),"templateMsg"===o&&r.default.report(r.default.ClickTmplMsgReporter.actionEvents.linkAccount,c,r.default.ClickTmplMsgReporter.actionCategory);case 16:case"end":return n.stop()}}),a)})))()},isValidPhoneNumber:function(e){return/^1[3456789]\d{9}$/.test(e)},getCarAccountTitle:function(e,t){return"".concat(e||"").concat(t||"")},renderLinkStatusWithWecarId:function(){var e=this;return a(n.default.mark((function a(){var o,c,i,s,u,d,l,f,h,p,g,k,v,m,w,x,b,C,I;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=e.onLoadOptions,c=o.wecarId,i=o.linkCode,s=o.sceneType,u={},d={flag:!0,linkCode:""},n.prev=3,n.next=6,Promise.all([r.default.getLinkStatus(c,e.vAccountId,i),r.default.phoneCheck(c)]);case 6:if(l=n.sent,f=t(l,2),u=f[0],d=f[1],p=(h=u).linkStatus,g=p.isLoginVUser,k=p.isLinked,v=h.vUserInfo,m=v.vPhone,w=v.vUserId,x=v.brandName,b=v.modelName,C=e.getCarAccountTitle(x,b),!k||"3"===s){n.next=15;break}return e.handleLinkSuccess(),n.abrupt("return");case 15:I=e.formatAccountName(C),e.updateLinkInfo(g,d,I,m,w),n.next=22;break;case 19:n.prev=19,n.t0=n.catch(3),e.handleLinkStatusErr(n.t0);case 22:case"end":return n.stop()}}),a,null,[[3,19]])})))()},updateLinkInfo:function(e,t,n,a,r){if(this.vAccountId||e){var o=this.data.tip;!t.flag&&t.linkCode&&(o="监测到当前车辆已登录车厂账号，点击按钮即可关联成功"),this.setData({phone:s(a),getCodeEnabled:!0,tip:o,phoneFlag:t,code:t.linkCode,linkAccountEnabled:!0,loading:!1})}else{var c="3"===this.sceneType?"账号登录":"账号关联";this.showErrResult(c,"该车辆目前没有".concat(n,"登录"),"请先在车机登录".concat(n))}this.vAccountId||(this.vAccountId=r)},handleLinkStatusErr:function(e){i.error(JSON.stringify(e));var n=e||{},a=n.errCode,r=n.resData.vUserInfo,o=void 0===r?{}:r,c=n.errMsg,s=o.brandName,u=o.modelName,d=this.formatAccountName("".concat(s||"").concat(u||"")),l="3"===this.sceneType?"登录":"关联",f=this.formatLinkStatusError(a,c,l,d),h=t(f,2),p=h[0],g=h[1];this.showErrResult("账号".concat(l),p,g)},formatLinkStatusError:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=arguments.length>2?arguments[2]:void 0,r=arguments.length>3?arguments[3]:void 0,o=e(e(e(e({},u.NON_EXISTENT_UID,["该车辆目前没有".concat(r,"登录"),"请先在车上登录".concat(r)]),u.NON_EXISTENT_CAR_MAKER_ACCOUNT,["该车辆目前没有".concat(r,"登录"),"请先在车上登录".concat(r)]),u.LINK_UNUSABLE,["当前链接已失效","请在车机上重新扫描二维码"]),u.INVALID_PHONE,["".concat(r,"手机号不合法"),"请修改".concat(r,"手机号后再进行").concat(a)]);return o[t]||["".concat(a,"失败"),n]},handleLinkSuccess:function(){var e=this;return a(n.default.mark((function t(){var a,r;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.onLoadOptions.from,r="3"===e.sceneType?"登录成功":"关联成功",wx.showToast({title:r}),t.next=5,new Promise((function(e){return setTimeout(e,1500)}));case 5:"setting"===a||"acctInfo"===a?wx.navigateBack():wx.redirectTo({url:"/modules/car/index/index"});case 6:case"end":return t.stop()}}),t)})))()},onInputCode:function(e){var t=e.detail.value.replace(/[^0-9]/g,"");this.setData({code:t,linkAccountEnabled:6===t.length})},getCode:function(){var e=this;return a(n.default.mark((function t(){var a,o,c,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.onLoadOptions,o=a.wecarId,c=a.from,!e.getCodeTimer&&e.data.getCodeEnabled){t.next=3;break}return t.abrupt("return");case 3:if(e.getCodeTimer=!0,e.setData({getCodeEnabled:!1,codeBtnText:"发送中"}),e.vAccountId){t.next=9;break}return wx.showToast({title:"参数不完整",icon:"none"}),e.resetGetCodeStatus(),t.abrupt("return");case 9:if(wx.showLoading({mask:!0}),t.prev=10,"acctInfo"!==c){t.next=16;break}return t.next=14,r.default.sendSmsCode(o,e.vAccountId);case 14:t.next=18;break;case 16:return t.next=18,r.default.getLinkCode(o,e.vAccountId);case 18:wx.showToast({title:"发送成功"}),e.getCodeCountdown(),t.next=27;break;case 22:t.prev=22,t.t0=t.catch(10),i=(null===t.t0||void 0===t.t0?void 0:t.t0.errMsg)||"发送失败",wx.showToast({title:i,icon:"none"}),e.resetGetCodeStatus();case 27:wx.hideLoading();case 28:case"end":return t.stop()}}),t,null,[[10,22]])})))()},getCodeCountdown:function(){var e=this,t=60;this.setData({codeBtnText:"".concat(t,"s")}),this.getCodeTimer=setInterval((function(){0!==t?(t-=1,e.setData({codeBtnText:"".concat(t,"s")})):e.resetGetCodeStatus()}),1e3)},resetGetCodeStatus:function(){clearInterval(this.getCodeTimer),this.getCodeTimer=null,this.setData({getCodeEnabled:!0,codeBtnText:"获取验证码"})},linkOrLogin:function(){var e=this;return a(n.default.mark((function t(){var a,o,c,i,s,d,l,f,h,p,g,k,v,m;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.onLoadOptions,o=a.wecarId,c=a.sceneType,i=a.linkCode,s=a.loginCode,e.failParamLinkOrLogin()){t.next=4;break}return t.abrupt("return");case 4:if(e.isLinking=!0,d="关联中",l=!1,f="账号关联",h="未关联成功","3"===c&&(d="登录中",l=!0,f="账号登录",h="未登录成功"),wx.showLoading({title:d,mask:!0}),t.prev=11,p=e.getFromStatus(),g=p.src,!p.ifAcctInfo){t.next=18;break}return t.next=16,r.default.linkTspAcct(o,e.data.code);case 16:t.next=20;break;case 18:return t.next=20,r.default.linkAccount(o,e.vAccountId,e.data.code,i,l,s);case 20:e.isLinking=!1,g&&r.default.report(g,{wecarId:e.wecarId},r.default.LinkAccountReporter.actionCategory),e.handleLinkSuccess(),t.next=33;break;case 25:if(t.prev=25,t.t0=t.catch(11),e.isLinking=!1,k=t.t0||{},v=k.errCode,m=k.errMsg,v!==u.ERR_MSG_CODE){t.next=32;break}return wx.showToast({title:"验证码错误",icon:"none"}),t.abrupt("return");case 32:e.showErrResult(f,h,m);case 33:case"end":return t.stop()}}),t,null,[[11,25]])})))()},failParamLinkOrLogin:function(){var e=this.onLoadOptions.wecarId;return!this.data.linkAccountEnabled||this.isLinking?0:this.vAccountId&&e?1:(wx.showToast({title:"参数不完整",icon:"none"}),i.error("参数不完整，关联失败，vAccountId: ".concat(this.vAccountId,"， wecarId: ").concat(e)),0)},getFromStatus:function(){var e,t=!1;switch(this.onLoadOptions.from){case"acctInfo":t=!0;break;case"templateMsg":e=d.car;break;case"setting":e=d.miniPro;break;case"login":e=d.login}return{src:e,ifAcctInfo:t}},showErrResult:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";r.default.showResult({text:t,content:n,title:e,redirect:!0})},formatAccountName:function(e){var t=e;return t?t.endsWith("账号")||(t="".concat(t,"账号")):t="车主账号",t},tmsAutoReport:!0,tmsReportEvents:[{name:"linkOrLogin",type:"bind:tap"},{name:"onInputCode",type:"bind:input"},{name:"getCode",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/link/link.js'});require("modules/account/pages/link/link.js");$gwx0_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_8 || [];
function gz$gwx0_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'outer'])
Z([a,[3,'wrap '],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'confirmLink']],[1,'show']]])
Z([3,'handleUserProfileReady'])
Z([3,'user-icon'])
Z([3,'profile'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z([3,'package-name'])
Z(z[6])
Z([3,'userNickName'])
Z([a,z[2][1],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'linkSuccess']],[1,'show']]])
Z([[2,'==='],[[7],[3,'from']],[1,'bmwapp']])
Z([[7],[3,'enableAgreePrivacyAuthorization']])
Z([[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z([3,'handleConfirmtap'])
Z([3,'userMask'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_8=true;
var x=['./modules/account/pages/linkcar/linkcar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_8_1()
var xIB=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',2,e,s,gg)
var fKB=_mz(z,'tms-user-profile',['bind:ready',3,'class',1,'id',2,'readOnly',3,'type',4],[],e,s,gg)
_(oJB,fKB)
var cLB=_mz(z,'tms-user-profile',['class',8,'readOnly',1,'type',2],[],e,s,gg)
_(oJB,cLB)
_(xIB,oJB)
var hMB=_n('view')
_rz(z,hMB,'class',11,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,12,e,s,gg)){oNB.wxVkey=1
}
else{oNB.wxVkey=2
var cOB=_v()
_(oNB,cOB)
if(_oz(z,13,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,14,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
}
oNB.wxXCkey=1
_(xIB,hMB)
_(r,xIB)
var lQB=_mz(z,'userinfo-mask',['bind:confirmTap',15,'id',1],[],e,s,gg)
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/linkcar/linkcar.wxml'] = [$gwx0_XC_8, './modules/account/pages/linkcar/linkcar.wxml'];else __wxAppCode__['modules/account/pages/linkcar/linkcar.wxml'] = $gwx0_XC_8( './modules/account/pages/linkcar/linkcar.wxml' );
	;__wxRoute = "modules/account/pages/linkcar/linkcar";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/linkcar/linkcar.js";define("modules/account/pages/linkcar/linkcar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("./logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var a="https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132",o=getApp({allowDefault:!0}),s=o.user_ed,i=null;Page({data:{enableGetUserprofile:o.globalData.enableGetUserprofile,enableAgreePrivacyAuthorization:o.globalData.enableAgreePrivacyAuthorization,isPower:!0,errCode:"",pageType:"",code:"",countDown:"",wecarId:"",loginStatus:{},userInfo:{phone:"",userId:""},loginUserInfo:{userid:""},linkStatus:{isLinked:!1,isLoginVUser:!1},vUserInfo:{},errTitle:"",errMsg:"",showErrIcon:!0,phoneFlag:{flag:!0,linkCode:""},isLinkBmw:"notLink",channel:"1006767143"},onLoadOptions:{},onLoad:function(t){var n=this;return r(e.default.mark((function r(){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.onLoadOptions=t,n.asyncSetData({from:t.from}),wx.showLoading({mask:!0}),a=[n.renderUserInfo()],"bmwapp"!==t.from?a.push(n.renderLoginStatus(),n.renderChannelConf(),n.renderPhoneCheck(),n.renderLinkStatus()):a.push(n.bmwLinkStatus()),e.next=7,Promise.all(a);case 7:return wx.hideLoading(),e.next=10,n.updatePageType();case 10:case"end":return e.stop()}}),r)})))()},launchAppError:function(e){console.log("launchAppError",e.detail.errMsg),wx.reportEvent("launch_app_error",{errmsg:e.detail.errMsg})},launchAppCb:function(e){console.log("launchAppCb",e.detail),wx.reportEvent("launch_app_error",{errmsg:e.detail})},updatePageType:function(){var t=this;return r(e.default.mark((function r(){var n,a,o,s,i,u,c,d,l,f,p,h,v;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.data,a=n.pageType,o=n.userInfo.phone,s=n.linkStatus.isLinked,i=n.vUserInfo,c=(u=void 0===i?{}:i).vUserId,d=u.vPhone,l=n.phoneFlag,f=l.flag,p=l.linkCode,h=n.isLinkBmw,v=t.onLoadOptions.from,!a){e.next=4;break}return e.abrupt("return");case 4:if(!s&&"successLink"!==h){e.next=8;break}return e.next=7,t.asyncSetData({pageType:"linkSuccess"});case 7:return e.abrupt("return");case 8:if(c||"bmwapp"===v){e.next=12;break}return e.next=11,t.asyncSetData({pageType:"showError",errTitle:"车厂帐号未登录",errMsg:"请先登录车厂帐号,再进行关联操作"});case 11:return e.abrupt("return");case 12:if(f||!p){e.next=16;break}return e.next=15,t.asyncSetData({pageType:"confirmLink",code:p});case 15:return e.abrupt("return");case 16:if(d!==o&&("bmwapp"!==v||"notLink"!==h)){e.next=20;break}return e.next=19,t.asyncSetData({pageType:"confirmLink"});case 19:return e.abrupt("return");case 20:return e.next=22,t.asyncSetData({pageType:"verifyCodeLink"});case 22:case"end":return e.stop()}}),r)})))()},renderChannelConf:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i,u,c,d,l,f,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.wecarId,e.next=3,t.default.getChannelConf(a);case 3:return o=e.sent,s=o.brandConf,u=(i=void 0===s?{}:s).brand_name,c=void 0===u?"":u,d=i.model_name,l=void 0===d?"":d,f=i.logo_url,p=void 0===f?"":f,e.next=9,n.asyncSetData({accountTitle:"".concat(c).concat(l),accountLogoUrl:p});case 9:case"end":return e.stop()}}),r)})))()},renderPhoneCheck:function(){var n=this;return r(e.default.mark((function r(){var a,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.wecarId,o={flag:!0,linkCode:""},e.prev=2,e.next=5,t.default.phoneCheck(a);case 5:o=e.sent,e.next=10;break;case 8:e.prev=8,e.t0=e.catch(2);case 10:return e.next=12,n.asyncSetData({phoneFlag:o});case 12:case"end":return e.stop()}}),r,null,[[2,8]])})))()},renderLoginStatus:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.wecarId,e.next=3,t.default.getLoginUserInfo(a);case 3:return o=e.sent,s=o.loginStatus,i=o.userInfo,e.next=8,n.asyncSetData({wecarId:a,loginUserInfo:i,loginStatus:s});case 8:case"end":return e.stop()}}),r)})))()},renderLinkStatus:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i,u,c,d,l,f,p,h,v,w;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.wecarId,{flag:!0,linkCode:""},e.prev=2,e.next=5,t.default.getLinkStatus(a);case 5:return o=e.sent,s=o.linkStatus,i=o.vUserInfo,e.next=10,n.asyncSetData({linkStatus:s,vUserInfo:i});case 10:e.next=34;break;case 12:e.prev=12,e.t0=e.catch(2),u=e.t0.resData.vUserInfo,c=u.brandName,d=void 0===c?"":c,l=u.modelName,f=void 0===l?"":l,p=t.default.formatAccountName("".concat(d).concat(f)),h="关联失败",v=e.t0.errCode,w=e.t0.errMsg,e.t1=v,e.next=e.t1===v.NON_EXISTENT_UID||e.t1===v.NON_EXISTENT_CAR_MAKER_ACCOUNT?22:e.t1===v.LINK_UNUSABLE?25:e.t1===v.INVALID_PHONE?28:31;break;case 22:return h="该车辆目前没有".concat(p,"登录"),w="请先在车上登录".concat(p),e.abrupt("break",32);case 25:return h="当前链接已失效",w="请在车机上重新扫描二维码",e.abrupt("break",32);case 28:return h="".concat(p,"手机号不合法"),w="请修改".concat(p,"手机号后再进行关联"),e.abrupt("break",32);case 31:return e.abrupt("break",32);case 32:return e.next=34,n.asyncSetData({pageType:"showError",errTitle:h,errMsg:w});case 34:case"end":return e.stop()}}),r,null,[[2,12]])})))()},renderUserInfo:function(){var n=this;return r(e.default.mark((function r(){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.default.getUserInfo();case 2:return a=e.sent,e.next=5,n.asyncSetData({userInfo:a});case 5:case"end":return e.stop()}}),r)})))()},asyncSetData:function(e){var r=this;return new Promise((function(t){return r.setData(e,t)}))},handleCodeChange:function(e){this.setData({code:e.detail.value})},handleLinkBtnTap:function(n){var a=this;return r(e.default.mark((function r(){var o,s,i,u,c,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=n.detail,s=o.errMsg,i=o.userInfo,c=(u=void 0===i?{}:i).nickName,d=u.avatarUrl,!/fail/.test(s)){e.next=5;break}return e.abrupt("return");case 5:return t.default.setUserInfo(c,d),e.next=8,a.handleConfirmLink();case 8:case"end":return e.stop()}}),r)})))()},handleUserProfileReady:function(e){console.log("tms-ready",e),e.detail.userAvatarUrl&&"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png"!==e.detail.userAvatarUrl&&e.detail.userAvatarUrl!==a?this.setData({isPower:!1}):this.setData({isPower:!0})},handleConfirmPower:function(){var t=this;return r(e.default.mark((function n(){return e.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:wx.getUserProfile({desc:"提供更好的出行服务",complete:function(){var n=r(e.default.mark((function r(n){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(a=n.userInfo)){e.next=8;break}return e.next=4,o.tms.createRequest().post("user/info",a);case 4:s.dispatch({type:"userInfoUpdate",detail:{userNickName:a.nickName,userAvatarUrl:a.avatarUrl}}),t.setData({isPower:fasle}),e.next=9;break;case 8:t.setData({isPower:!0});case 9:case"end":return e.stop()}}),r)})));return function(e){return n.apply(this,arguments)}}()});case 1:case"end":return n.stop()}}),n)})))()},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},handleConfirmtap:function(t){var n=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.detail.userAvatarUrl&&"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png"!==t.detail.userAvatarUrl&&t.detail.userAvatarUrl!==a?(s.dispatch({type:"userInfoUpdate",detail:{userNickName:t.detail.userNickName,userAvatarUrl:t.detail.userAvatarUrl}}),n.setData({isPower:!1})):n.setData({isPower:!0});case 1:case"end":return e.stop()}}),r)})))()},handleConfirmLink:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i,u,c,d,l,f,p,h,v,w,m,k,x,g,b,y,L,I;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=n.onLoadOptions,o=a.wecarId,s=void 0===o?"":o,i=a.sceneId,u=void 0===i?"":i,c=a.vuserid,d=void 0===c?"":c,l=a.from,f=n.data,p=f.code,h=f.userInfo,v=h.userId,w=h.phone,m=f.loginUserInfo,k=f.vUserInfo,x=f.channel,e.prev=2,!m.userid||m.userid===v){e.next=10;break}return e.next=6,new Promise((function(e){return wx.showModal({title:"温馨提示",content:"关联成功后,已登陆的腾讯车联帐号".concat(m.nickname,",将切换为当前扫码微信帐号"),success:e,confirmText:"好的",cancelText:"取消关联",confirmColor:"#337efe",cancelColor:"#fe3333"})}));case 6:if(g=e.sent,g.confirm){e.next=10;break}return e.abrupt("return");case 10:if(wx.showLoading({mask:!0}),"bmwapp"!==l){e.next=16;break}return e.next=14,t.default.linkBmwAcct(x,d,v);case 14:e.next=19;break;case 16:return b=w!==k.vPhone,e.next=19,t.default.linkTspAcct(s,p,b,u);case 19:if(m.userid===v||"bmwapp"===l){e.next=25;break}if(!m.userid){e.next=23;break}return e.next=23,t.default.logoutCar(s);case 23:return e.next=25,t.default.loginCar(s,u);case 25:return e.next=27,n.asyncSetData({pageType:"linkSuccess"});case 27:wx.hideLoading(),e.next=40;break;case 30:if(e.prev=30,e.t0=e.catch(2),wx.hideLoading(),y=e.t0||{},L=y.errMsg,151!==(I=y.errCode)){e.next=37;break}return wx.showToast({title:L,icon:"none",duration:1e3}),e.abrupt("return");case 37:return n.setData({errCode:I}),e.next=40,n.asyncSetData({pageType:"showError",errTitle:"关联失败",errMsg:I?L:"网络异常"});case 40:case"end":return e.stop()}}),r,null,[[2,30]])})))()},handleGetCode:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,u,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.vUserInfo.vUserId,o=n.onLoadOptions.wecarId,s=void 0===o?"":o,e.prev=2,wx.showLoading({mask:!0}),e.next=6,t.default.getVerifyCode(s,a);case 6:return wx.hideLoading(),wx.showToast({title:"验证码发送成功",icon:"success",duration:1e3}),u=60,e.next=11,n.asyncSetData({countDown:u});case 11:i=setInterval((function(){(u-=1)>=0?n.setData({countDown:u}):(clearInterval(i),i=null)}),1e3),e.next=21;break;case 14:e.prev=14,e.t0=e.catch(2),wx.hideLoading(),c=(null===e.t0||void 0===e.t0?void 0:e.t0.errMsg)||"获取验证码失败",wx.showToast({title:c,icon:"none",duration:1e3}),clearInterval(i),i=null;case 21:case"end":return e.stop()}}),r,null,[[2,14]])})))()},handleFinish:function(){var t=this;return r(e.default.mark((function r(){var n,a,o,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=t.onLoadOptions,a=n.wecarId,o=void 0===a?"":a,s=n.from,i=void 0===s?"":s,wx.reLaunch({url:"/modules/car/index/index?wecarId=".concat(o,"&from=").concat(i)});case 2:case"end":return e.stop()}}),r)})))()},bmwLinkStatus:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i,u,c,d,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.vuserid,o=void 0===a?"":a,s=n.data,i=s.channel,u=s.userInfo.userId,c=void 0===u?"":u,e.prev=2,e.next=5,t.default.getBmwLinkStatus(i,c);case 5:if(d=e.sent,l=d.linked,f=d.vuserid,l){e.next=12;break}return e.next=10,n.asyncSetData({isLinkBmw:"notLink"});case 10:e.next=19;break;case 12:if(!l||o===f){e.next=17;break}return e.next=15,n.asyncSetData({isLinkBmw:"otherLink",pageType:"showError",errTitle:"关联失败"});case 15:e.next=19;break;case 17:return e.next=19,n.asyncSetData({isLinkBmw:"successLink"});case 19:e.next=25;break;case 21:return e.prev=21,e.t0=e.catch(2),e.next=25,n.asyncSetData({pageType:"showError",errTitle:"发生错误",errMsg:"请稍后重试！"});case 25:case"end":return e.stop()}}),r,null,[[2,21]])})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"handleUserProfileReady",type:"bind:ready"},{name:"handleConfirmPower",type:"bind:tap"},{name:"showUserinfoMask",type:"bind:tap"},{name:"handleConfirmLink",type:"bind:tap"},{name:"handleCodeChange",type:"bind:input"},{name:"handleGetCode",type:"bind:tap"},{name:"handleLinkBtnTap",type:"bind:getuserinfo"},{name:"launchAppError",type:"bind:error"},{name:"launchAppCb",type:"bind:launchapp"},{name:"handleFinish",type:"bind:agreeprivacyauthorization"},{name:"handleConfirmtap",type:"bind:confirmTap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/linkcar/linkcar.js'});require("modules/account/pages/linkcar/linkcar.js");$gwx0_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_9 || [];
function gz$gwx0_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inited']])
Z([3,'onReportPageTouch'])
Z([a,[3,'info '],[[2,'?:'],[[7],[3,'linkSuccessful']],[1,'linked'],[1,'']]])
Z([3,'avatar'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z([3,'nickname'])
Z(z[4])
Z([3,'userNickName'])
Z([[2,'!'],[[7],[3,'gotUserInfo']]])
Z([3,'content'])
Z([[2,'!'],[[7],[3,'linkCompleted']]])
Z(z[6])
Z(z[4])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_9=true;
var x=['./modules/account/pages/linkvacct/linkvacct.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_9_1()
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
var bUB=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var oVB=_mz(z,'tms-user-profile',['class',3,'readOnly',1,'type',2],[],e,s,gg)
_(bUB,oVB)
var xWB=_mz(z,'tms-user-profile',['class',6,'readOnly',1,'type',2],[],e,s,gg)
_(bUB,xWB)
_(tSB,bUB)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,9,e,s,gg)){eTB.wxVkey=1
}
else{eTB.wxVkey=2
var oXB=_n('view')
_rz(z,oXB,'class',10,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,11,e,s,gg)){fYB.wxVkey=1
var cZB=_mz(z,'tms-user-profile',['class',12,'readOnly',1,'type',2],[],e,s,gg)
_(fYB,cZB)
}
else{fYB.wxVkey=2
}
fYB.wxXCkey=1
fYB.wxXCkey=3
_(eTB,oXB)
}
eTB.wxXCkey=1
eTB.wxXCkey=3
}
tSB.wxXCkey=1
tSB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/linkvacct/linkvacct.wxml'] = [$gwx0_XC_9, './modules/account/pages/linkvacct/linkvacct.wxml'];else __wxAppCode__['modules/account/pages/linkvacct/linkvacct.wxml'] = $gwx0_XC_9( './modules/account/pages/linkvacct/linkvacct.wxml' );
	;__wxRoute = "modules/account/pages/linkvacct/linkvacct";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/linkvacct/linkvacct.js";define("modules/account/pages/linkvacct/linkvacct.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=o(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("../../logic/Controller"));function o(t){return t&&t.__esModule?t:{default:t}}var r=getApp({allowDefault:!0}).tms.getLogManager();Page({data:{canGobackToApp:!1,isIpx:n.default.isIPX(),inited:!1,gotUserInfo:!1,authFailed:!1,vAcct:{id:"",logo:"",title:"",nickname:""},showRetry:!1,linkCompleted:!1,linkSuccessful:!1,retCode:n.default.ErrCodes.OK,retMsg:"",myUserInfo:{}},options:{launchSrc:"",code:""},linking:!1,getVAcctInfoProm:null,onLoad:function(n){var o=this;return e(t.default.mark((function e(){var a;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r.log("options: ".concat(JSON.stringify(n))),wx.showLoading({title:"",mask:!0}),a=o.appLaunchByApp(),o.setData({canGobackToApp:a}),o.options=n,o.getVAcctInfo().then((function(){setTimeout(wx.hideLoading,500)})).catch((function(){setTimeout(wx.hideLoading,500)}));case 6:case"end":return t.stop()}}),e)})))()},appLaunchByApp:function(){var t=wx.getStorageSync("appShowScene");return 1036===t||1069===t},getVAcctInfo:function(){var t=this;return this.getVAcctInfoProm||(this.getVAcctInfoProm=n.default.getVAcctInfo(this.options.launchSrc,this.options.code).then((function(e){var n=e||{},o=n.vUserId,r=n.logo,a=n.vAcctTitle,i=n.vNickname;t.setData({inited:!0,vAcct:{id:o||"",logo:r||"",title:a||"",nickname:i},showRetry:!1})})).catch((function(e){r.error("获取车厂账号信息失败：".concat(JSON.stringify(e)));var o=e||{},a=o.errCode,i=o.errMsg,c=void 0===i?"":i;wx.hideLoading();var s=a===n.default.ErrCodes.NET_ERR;return t.setData({inited:!0,linkCompleted:!0,linkSuccessful:!1,errMsg:s?"当前网络不稳定，请稍后重试":c,retCode:s?a:n.default.ErrCodes.SERVER_ERR,retMsg:s?"当前网络不稳定，请稍后重试":"服务器错误，获取车厂账号信息失败",showRetry:a===n.default.ErrCodes.NET_ERR}),t.getVAcctInfoProm=null,Promise.reject(e)}))),this.getVAcctInfoProm},onGotUserInfo:function(t){var e,o=this;try{e=JSON.parse(t.detail.rawData)}catch(t){return void this.setData({authFailed:!0})}wx.showLoading({title:"授权中",mask:!0}),n.default.updateUserInfo(e).then((function(){wx.showToast({title:"授权成功"}),o.setData({gotUserInfo:!0,authFailed:!1})})).catch((function(){wx.hideLoading(),o.setData({authFailed:!0})}))},link:function(){var t=this;this.linking||(this.linking=!0,wx.showLoading({title:"绑定中",mask:!0}),this.getVAcctInfo().then((function(){return n.default.linkAcct(t.options.launchSrc,t.data.vAcct.id)})).then((function(){t.linking=null,wx.hideLoading(),t.setData({linkCompleted:!0,linkSuccessful:!0,retCode:n.default.ErrCodes.OK,retMsg:"关联成功"})})).catch((function(e){t.linking=null,r.error("关联车厂账号失败：".concat(JSON.stringify(e)));var o=e||{},a=o.errCode,i=o.errMsg,c=void 0===i?"":i;wx.hideLoading();var s=a,d=c;switch(a){case n.default.ErrCodes.NET_ERR:d="网络错误，关联失败";break;case n.default.ErrCodes.USER_LINKED:case n.default.ErrCodes.VUSER_LINKED:break;default:s=n.default.ErrCodes.SERVER_ERR,d="服务器错误，关联失败"}t.setData({retCode:s,retMsg:d,errMsg:a===n.default.ErrCodes.NET_ERR?"当前网络不稳定，请稍后重试":c,linkCompleted:!0,linkSuccessful:!1,showRetry:a===n.default.ErrCodes.NET_ERR})})))},returnToAppError:function(t){wx.showToast({title:"返回失败",icon:"none"}),r.error("跳转回APP失败：".concat(t.detail.errMsg))},goToHome:function(){wx.redirectTo({url:"/".concat("modules/car/index/index")})},tmsAutoReport:!0,tmsReportEvents:[{name:"onGotUserInfo",type:"bind:getuserinfo"},{name:"link",type:"bind:tap"},{name:"returnToAppError",type:"bind:error"},{name:"goToHome",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/linkvacct/linkvacct.js'});require("modules/account/pages/linkvacct/linkvacct.js");$gwx0_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_10 || [];
function gz$gwx0_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'container'])
Z([3,'head'])
Z([3,'avatar'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z([3,'nickname'])
Z(z[4])
Z([3,'userNickName'])
Z([[2,'!'],[[7],[3,'showUnionLoginErr']]])
Z([3,'button-box'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'checked']]],[[2,'!'],[[7],[3,'protocolChecked']]]],[[7],[3,'loading']]])
Z([[2,'&&'],[[7],[3,'hasUserInfo']],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z([[2,'&&'],[[7],[3,'hasUserInfo']],[[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]]])
Z([[7],[3,'enableGetUserprofile']])
Z([[7],[3,'enableAgreePrivacyAuthorization']])
Z([[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z([3,'handleConfirmtap'])
Z([3,'userMask'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_10=true;
var x=['./modules/account/pages/login/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_10_1()
var o2B=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var o4B=_n('view')
_rz(z,o4B,'class',2,e,s,gg)
var l5B=_mz(z,'tms-user-profile',['class',3,'readOnly',1,'type',2],[],e,s,gg)
_(o4B,l5B)
var a6B=_mz(z,'tms-user-profile',['class',6,'readOnly',1,'type',2],[],e,s,gg)
_(o4B,a6B)
_(o2B,o4B)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,9,e,s,gg)){c3B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',10,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,11,e,s,gg)){e8B.wxVkey=1
}
else if(_oz(z,12,e,s,gg)){e8B.wxVkey=2
}
else if(_oz(z,13,e,s,gg)){e8B.wxVkey=3
}
else{e8B.wxVkey=4
var b9B=_v()
_(e8B,b9B)
if(_oz(z,14,e,s,gg)){b9B.wxVkey=1
}
else{b9B.wxVkey=2
var o0B=_v()
_(b9B,o0B)
if(_oz(z,15,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,16,e,s,gg)){xAC.wxVkey=1
}
o0B.wxXCkey=1
xAC.wxXCkey=1
}
b9B.wxXCkey=1
}
e8B.wxXCkey=1
_(c3B,t7B)
}
else{c3B.wxVkey=2
}
c3B.wxXCkey=1
_(r,o2B)
var oBC=_mz(z,'userinfo-mask',['bind:confirmTap',17,'id',1],[],e,s,gg)
_(r,oBC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/login/login.wxml'] = [$gwx0_XC_10, './modules/account/pages/login/login.wxml'];else __wxAppCode__['modules/account/pages/login/login.wxml'] = $gwx0_XC_10( './modules/account/pages/login/login.wxml' );
	;__wxRoute = "modules/account/pages/login/login";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/login/login.js";define("modules/account/pages/login/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=i(require("../../../../@babel/runtime/regenerator")),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../config/pages"),n=require("../../utils/util"),a=i(require("../../logic/Controller"));function i(e){return e&&e.__esModule?e:{default:e}}var c,s,l,u,d,f,g,h=getApp({allowDefault:!0}),p=h.tms.createRequest(),w=h.tms.getLogManager(),m=h.tms.getRealtimeLogManager(),k=h.tms.getReporter(),v=a.default.ErrCodes,x=a.default.LoginReporter.actionEvents;function L(){var e;(e=console).log.apply(e,arguments),w.log.apply(w,arguments),m.info.apply(m,arguments)}Page({data:{enableGetUserprofile:h.globalData.enableGetUserprofile,enableAgreePrivacyAuthorization:h.globalData.enableAgreePrivacyAuthorization,loading:!0,hasUserInfo:!1,checked:!0,protocolChecked:!1,authStatus:"",showUnionLoginErr:!1,vAcctTitle:"",btnText:"确认登录",canUseGetUserProfile:wx.getUserProfile&&!0,showProtocol:!1},onLoadOptions:{},wecarId:"",gettingUserInfo:!1,onLoad:function(e){var r=this;return o(t.default.mark((function o(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:L("login page onLoad",e),r.onLoadOptions=e,c=e.wecarId||"",r.wecarId=e.wecarId,s=e.loginCode||"",d=e.sceneType||"0",g=e.extraData||"",f=e.ver||"",r.setData({btnText:"3"===d?"确认授权":"确认登录"}),r.checkProtocolConfig(),a.default.report(x.openFromTmplMsg,c,a.default.LoginReporter.actionCategory),a.default.report(a.default.ClickTmplMsgReporter.actionEvents.login,c,a.default.ClickTmplMsgReporter.actionCategory),k.report2("logincarShow",e.channel);case 13:case"end":return t.stop()}}),o)})))()},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},handleConfirmtap:function(){this.loginHandler()},getUserInfoHandler:function(e){var t=e.detail.userInfo;t&&("微信用户"!==t.nickName&&a.default.updateUserInfo(t),this.loginHandler())},handleGetUserProfile:function(){var e=this;return o(t.default.mark((function o(){var r,n;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.gettingUserInfo){t.next=2;break}return t.abrupt("return");case 2:return e.gettingUserInfo=!0,t.next=5,new Promise((function(e){wx.getUserProfile({desc:"为向您提供更好的服务",complete:e})}));case 5:r=t.sent,n=r.userInfo,e.gettingUserInfo=!1,n&&(a.default.updateUserInfo(n),e.loginHandler());case 9:case"end":return t.stop()}}),o)})))()},onShow:function(){var e=this;c?(wx.showNavigationBarLoading(),this.setData({loading:!0}),a.default.getLoginStatus(c,s,d,g,f).then(function(){var r=o(t.default.mark((function o(r){var n,i,s,f,g,h,p;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.hideNavigationBarLoading(),i=(n=r||{}).isLoginUser,s=n.isLoginVUser,f=n.isLinked,g=n.vAcctTitle,l=s,u=f,!i){t.next=8;break}"3"===d?wx.redirectTo({url:"/modules/car/index/index?wecarId=".concat(c,"&from=login")}):e.handleLoginSuccess(),t.next=17;break;case 8:if("1"!==d||f){t.next=12;break}e.setData({showUnionLoginErr:!0,vAcctTitle:g||""}),t.next=17;break;case 12:return t.next=14,a.default.getUserInfo();case 14:h=t.sent,p=h.nickname&&"微信用户"!==h.nickname,e.setData({loading:!1,hasUserInfo:p});case 17:case"end":return t.stop()}}),o)})));return function(e){return r.apply(this,arguments)}}()).catch((function(t){wx.hideNavigationBarLoading();var o=t||{},r=o.errCode,n=o.errMsg;r===v.LINK_UNUSABLE?e.handleUnusableLink():(w.error(t),e.showErrResult(n||"获取用户登录状态失败"))}))):w.error("No wecarId found")},loginHandler:(0,n.throttle)((function(){var e=this,t=this.onLoadOptions.channel;if(k.report2("onLoginClick",t),"3"===d)return this.updatecurProtocolVersion(),void wx.redirectTo({url:"/modules/account/pages/link/link?wecarId=".concat(c,"&from=login&sceneType=").concat(d,"&loginCode=").concat(s)});wx.showLoading({title:"登录中"}),a.default.report(x.clickLoginBtn,this.wecarId,a.default.LoginReporter.actionCategory),a.default.loginCar(c,s,d,g,f).then((function(){a.default.report(x.loginSucc,e.wecarId,a.default.LoginReporter.actionCategory),e.handleLoginSuccess()})).catch((function(t){a.default.report(x.loginFail,e.wecarId,a.default.LoginReporter.actionCategory);var o=t||{},r=o.errCode,n=o.errMsg;r===v.LINK_UNUSABLE?e.handleUnusableLink():330===r?(w.error(t),a.default.report(1041,e.wecarId),wx.showModal({title:"登录失败",content:"当前账号绑定车辆数已达上限，请删除车辆后重新扫码绑定",showCancel:!1,confirmText:"前去管理",confirmColor:"#337efe",success:function(t){t.confirm&&(a.default.report(1042,e.wecarId),wx.reLaunch({url:"/modules/car/pages/carlist/carlist"}))}})):(w.error(t),e.showErrResult(n))}))})),handleLoginSuccess:function(){var e=this;wx.showToast({title:"登录成功"}),this.updatecurProtocolVersion(),setTimeout((function(){"1"!==d&&!u&&l?wx.redirectTo({url:"/modules/account/pages/link/link?wecarId=".concat(c,"&from=login")}):e.redirectToHome()}),1500)},clickCheckBox:function(){this.setData({checked:!this.data.checked})},clickPrototolCheckBox:function(){this.setData({protocolChecked:!this.data.protocolChecked})},handleUnusableLink:function(){this.showErrResult("请在车机上重新扫描二维码","当前链接已失效")},showErrResult:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"登录失败";a.default.showResult({title:"授权登录",text:t,content:e,redirect:!0})},redirectToHome:function(){wx.redirectTo({url:"/".concat(r.Home,"?wecarId=").concat(c,"&from=login")})},navProtocol:function(){wx.navigateTo({url:"/modules/me/pages/protocol/protocol"})},showProtocolToast:function(){c?wx.showToast({title:this.data.protocolChecked?"请先同意车辆使用我的微信用户信息":"请先同意腾讯我的车小程序协议与规则",icon:"none"}):wx.showToast({title:"wecarId不存在",icon:"none"})},fetchProtocolConfig:function(){return o(t.default.mark((function o(){var r,n,a,i,c,s,l;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"加载中..."}),t.prev=1,n=[r="/mycar/wecar/config"],t.next=6,p.post("marketing/config",{configPaths:n});case 6:return a=t.sent,i=a.resData,c=i.filter((function(e){return e.configPath===r})),s=e(c,1),l=s[0],wx.hideLoading(),t.abrupt("return",JSON.parse(l.configValue));case 13:return t.prev=13,t.t0=t.catch(1),w.error("FAQ fetchConfig Error:",t.t0),wx.hideLoading(),t.abrupt("return",null);case 18:case"end":return t.stop()}}),o,null,[[1,13]])})))()},checkProtocolConfig:function(){var e=this;return o(t.default.mark((function o(){var r,n;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.fetchProtocolConfig();case 2:r=t.sent,console.log("~~~login checkProtocolConfig",r),wx.setStorageSync("protocolConfig",r),(n=wx.getStorageSync("curProtocolVersion"))&&n===r.version?e.setData({showProtocol:!1,protocolChecked:!0}):e.setData({showProtocol:!0});case 7:case"end":return t.stop()}}),o)})))()},updatecurProtocolVersion:function(){var e=wx.getStorageSync("protocolConfig"),t=e&&e.version;console.log("updatecurProtocolVersion",t),wx.setStorageSync("curProtocolVersion",t)},tmsAutoReport:!0,tmsReportEvents:[{name:"clickCheckBox",type:"bind:tap"},{name:"clickPrototolCheckBox",type:"bind:tap"},{name:"navProtocol",type:"bind:tap"},{name:"showProtocolToast",type:"bind:tap"},{name:"handleGetUserProfile",type:"bind:agreeprivacyauthorization"},{name:"getUserInfoHandler",type:"bind:getuserinfo"},{name:"showUserinfoMask",type:"bind:agreeprivacyauthorization"},{name:"handleConfirmtap",type:"bind:confirmTap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/login/login.js'});require("modules/account/pages/login/login.js");$gwx0_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_11 || [];
function gz$gwx0_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'outer'])
Z([a,[3,'wrap '],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'phoneAuth']],[1,'show']]])
Z([[7],[3,'enableAgreePrivacyAuthorization']])
Z([[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z([a,z[2][1],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'confirmLogin']],[1,'show']]])
Z([3,'user-icon'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z([3,'package-name'])
Z(z[7])
Z([3,'userNickName'])
Z([[7],[3,'isCheck']])
Z(z[3])
Z(z[4])
Z([[2,'!'],[[7],[3,'isCheck']]])
Z([[7],[3,'showProtocol']])
Z([a,z[2][1],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'phoneEdit']],[1,'show']]])
Z(z[12])
Z(z[15])
Z(z[16])
Z([[2,'!'],[[7],[3,'subscribed']]])
Z([[2,'!'],[[7],[3,'qualified']]])
Z([3,'handleConfirmtap'])
Z([a,[3,'设置头像昵称用于创建'],[[6],[[12],[[6],[[7],[3,'helper']],[3,'getPackageInfo']],[[5],[[7],[3,'packageName']]]],[3,'name']],[3,'账号']])
Z([[2,'||'],[[6],[[12],[[6],[[7],[3,'helper']],[3,'getPackageInfo']],[[5],[[7],[3,'packageName']]]],[3,'img']],[1,'./images/default.png']])
Z([3,'userMask'])
Z(z[24][2])
Z([3,'customCaptcha'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_11=true;
var x=['./modules/account/pages/logincar/logincar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_11_1()
var cDC=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var oFC=_n('view')
_rz(z,oFC,'class',2,e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,3,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,4,e,s,gg)){oHC.wxVkey=1
}
cGC.wxXCkey=1
oHC.wxXCkey=1
_(cDC,oFC)
var lIC=_n('view')
_rz(z,lIC,'class',5,e,s,gg)
var bMC=_mz(z,'tms-user-profile',['class',6,'readOnly',1,'type',2],[],e,s,gg)
_(lIC,bMC)
var oNC=_mz(z,'tms-user-profile',['class',9,'readOnly',1,'type',2],[],e,s,gg)
_(lIC,oNC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,12,e,s,gg)){aJC.wxVkey=1
var xOC=_v()
_(aJC,xOC)
if(_oz(z,13,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(aJC,oPC)
if(_oz(z,14,e,s,gg)){oPC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,15,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(lIC,eLC)
if(_oz(z,16,e,s,gg)){eLC.wxVkey=1
}
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
_(cDC,lIC)
var fQC=_n('view')
_rz(z,fQC,'class',17,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,18,e,s,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,19,e,s,gg)){hSC.wxVkey=1
}
var oTC=_v()
_(fQC,oTC)
if(_oz(z,20,e,s,gg)){oTC.wxVkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
oTC.wxXCkey=1
_(cDC,fQC)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,21,e,s,gg)){hEC.wxVkey=1
var cUC=_v()
_(hEC,cUC)
if(_oz(z,22,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
}
hEC.wxXCkey=1
_(r,cDC)
var oVC=_mz(z,'userinfo-mask',['bind:confirmTap',23,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(r,oVC)
var lWC=_n('custom-captcha')
_rz(z,lWC,'id',28,e,s,gg)
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/logincar/logincar.wxml'] = [$gwx0_XC_11, './modules/account/pages/logincar/logincar.wxml'];else __wxAppCode__['modules/account/pages/logincar/logincar.wxml'] = $gwx0_XC_11( './modules/account/pages/logincar/logincar.wxml' );
	;__wxRoute = "modules/account/pages/logincar/logincar";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/logincar/logincar.js";define("modules/account/pages/logincar/logincar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),n=i(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("./logic/Controller")),o=require("../../utils/util");function i(e){return e&&e.__esModule?e:{default:e}}var s=null,c=null,u=getApp({allowDefault:!0}),d=u.tms,p=d.createRequest(),f=u.tms.getLogManager(),l=d.getRealtimeLogManager(),h=u.tms.getReporter();function g(){var e;(e=console).log.apply(e,arguments),f.log.apply(f,arguments),l.info.apply(l,arguments)}Page({data:{enableGetUserprofile:u.globalData.enableGetUserprofile,enableAgreePrivacyAuthorization:u.globalData.enableAgreePrivacyAuthorization,pageType:"",code:"",countDown:"",subscribed:!1,wecarId:"",packageName:"",loginStatus:{},userInfo:{},loginUserInfo:{},errMsg:"登录失败",qualified:!1,phoneUsed:"",canUseGetUserProfile:wx.getUserProfile&&!0,activityInfo:{},isCheck:!1,showProtocol:!0},onLoadOptions:{},asyncSetData:function(e){var t=this;return new Promise((function(n){return t.setData(e,n)}))},onLoad:function(e){var t=this;return a(n.default.mark((function a(){var o,i,s,c,u,d,p,f,l,v,w;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(g("login page onLoad",e),t.onLoadOptions=e,o=t.onLoadOptions,i=o.finished,s=o.wecarId,c=o.scene,u=o.packageName,d=void 0===u?"":u,p=o.channel,"true"!==i){n.next=6;break}return t.setData({pageType:"showError",errMsg:"二维码解析失败"}),n.abrupt("return");case 6:return wx.showLoading({mask:!0}),n.next=9,Promise.all([t.renderUserInfo(),t.syncSubscribeStatus(),t.renderLoginStatus(),t.renderChannelConf(),t.renderCarInfo(),t.renderTaiActivity(),t.renderActivityInfo(),t.checkProtocolConfig()]);case 9:return wx.hideLoading(),n.next=12,t.updatePageType();case 12:f=t.data.userInfo,l=f.phone,v=f.nickname,w=f.headImgUrl,r.default.report({4:s,26:"1",27:"1130",31:d,32:c,33:l,34:v,35:w,37:t.onLoadOptions}),h.report2("logincarShow",p);case 15:case"end":return n.stop()}}),a)})))()},onShow:function(){this.data.pageType&&this.syncSubscribeStatus()},onHide:function(){clearInterval(c)},updatePageType:function(){var e=this;return a(n.default.mark((function t(){var a,r,o,i,s,c,u,d,p,f;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,r=a.userInfo,o=r.phone,i=r.nickname,s=r.headImgUrl,c=r.userId,u=a.loginStatus,d=void 0===u?{}:u,p=a.loginUserInfo,f=void 0===p?{}:p,null!=d&&d.isLoginUser){t.next=9;break}if(!i||!s||"微信用户"===i){t.next=6;break}return t.next=5,e.asyncSetData({pageType:"confirmLogin"});case 5:return t.abrupt("return");case 6:return t.next=8,e.asyncSetData({pageType:"userInfoAuth"});case 8:return t.abrupt("return");case 9:if((null==f?void 0:f.userid)!==c){t.next=18;break}if(!o){t.next=15;break}return t.next=13,e.asyncSetData({pageType:"loginSuccess"});case 13:return e.postLoginSuccess(),t.abrupt("return");case 15:return t.next=17,e.asyncSetData({pageType:"phoneAuth"});case 17:return t.abrupt("return");case 18:return t.next=20,e.asyncSetData({pageType:"showError",errMsg:"当前车辆已登录其他用户"});case 20:case"end":return t.stop()}}),t)})))()},renderTaiActivity:function(){var e=this;return a(n.default.mark((function t(){var a;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getTaiQualify();case 2:return a=t.sent,t.next=5,e.asyncSetData({qualified:a});case 5:case"end":return t.stop()}}),t)})))()},postLoginSuccess:function(){var e=this.onLoadOptions,t=e.wecarId,n=e.scene,a=e.packageName,o=void 0===a?"":a,i=e.channel,s=this.data.userInfo,c=s.phone,u=s.nickname,d=s.headImgUrl;r.default.report({4:t,26:"1",27:"1152",31:o,32:n,33:c,34:u,35:d,37:this.onLoadOptions}),h.report2("loginSuccess",i)},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},handleConfirmtap:function(){var e=this;return a(n.default.mark((function t(){var a,o,i,s,c,u,d,p,f,l;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.onLoadOptions,o=a.wecarId,i=void 0===o?"":o,s=a.scene,c=a.packageName,u=void 0===c?"":c,d=e.data.userInfo,p=d.phone,f=d.nickname,l=d.headImgUrl,r.default.report({4:i,26:"1",27:"1140",31:u,32:s,33:p,34:f,35:l,37:e.onLoadOptions}),t.prev=3,wx.showLoading({mask:!0}),t.next=7,e.handleLogin();case 7:wx.hideLoading(),r.default.report({4:i,13:2,14:5,26:4,27:4001}),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(3),wx.hideLoading(),wx.showToast({title:"登录失败",icon:"none",duration:1e3});case 15:case"end":return t.stop()}}),t,null,[[3,11]])})))()},renderCarInfo:function(){var e=this;return a(n.default.mark((function t(){var a,o,i,s,c,u;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.onLoadOptions.wecarId,t.next=3,r.default.getCarInfo(a);case 3:return o=t.sent,i=o.v2BrandName,s=void 0===i?"":i,c=o.v2SeriesName,u=void 0===c?"":c,t.next=10,e.asyncSetData({modelTitle:"".concat(s).concat(u)});case 10:case"end":return t.stop()}}),t)})))()},renderChannelConf:function(){var e=this;return a(n.default.mark((function t(){var a,o,i,s,c,u,d,p;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.onLoadOptions.wecarId,t.next=3,r.default.getChannelConf(a);case 3:return o=t.sent,i=o.brandConf,c=(s=void 0===i?{}:i).brand_name,u=void 0===c?"":c,d=s.model_name,p=void 0===d?"":d,t.next=9,e.asyncSetData({accountTitle:"".concat(u).concat(p)});case 9:case"end":return t.stop()}}),t)})))()},renderLoginStatus:function(){var e=this;return a(n.default.mark((function t(){var a,o,i,s,c,u;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.onLoadOptions,o=a.wecarId,i=a.packageName,t.next=3,r.default.getLoginUserInfo(o);case 3:return s=t.sent,c=s.loginStatus,u=s.userInfo,t.next=8,e.asyncSetData({wecarId:o,packageName:i,loginUserInfo:u,loginStatus:c});case 8:case"end":return t.stop()}}),t)})))()},syncSubscribeStatus:function(){var e=this;return a(n.default.mark((function t(){var o,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return clearInterval(c),o=function(){var t=a(n.default.mark((function t(){var a,o;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getSubscribeStatus();case 2:if(a=t.sent,o=e.data.pageType,!a||"loginSuccess"!==o){t.next=9;break}clearInterval(c),e.navigateAfterLogin(),t.next=11;break;case 9:return t.next=11,e.asyncSetData({subscribed:a});case 11:return t.abrupt("return",a);case 12:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),c=setInterval((function(){return o()}),2e3),t.next=5,o();case 5:return i=t.sent,t.abrupt("return",i);case 7:case"end":return t.stop()}}),t)})))()},renderUserInfo:function(){var e=this;return a(n.default.mark((function t(){var a;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getUserInfo();case 2:return a=t.sent,t.next=5,e.asyncSetData({userInfo:a});case 5:case"end":return t.stop()}}),t)})))()},handlePhoneChange:function(e){this.setData({"userInfo.phone":e.detail.value})},handleCodeChange:function(e){this.setData({code:e.detail.value})},handleGetCode:function(e){var t=this;return a(n.default.mark((function o(){return n.default.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(e.currentTarget.dataset.valid){o.next=3;break}return o.abrupt("return");case 3:t.selectComponent("#customCaptcha").getCaptcha(function(){var e=a(n.default.mark((function e(a){var o,i,c;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({mask:!0}),o=t.data.userInfo.phone,e.prev=2,e.next=5,r.default.getVerifyCode(o,a);case 5:return wx.showToast({title:"验证码发送成功",icon:"success",duration:1e3}),i=60,wx.hideLoading(),e.next=10,t.asyncSetData({countDown:i});case 10:s=setInterval((function(){(i-=1)>=0?t.setData({countDown:i}):clearInterval(s)}),1e3),e.next=19;break;case 13:e.prev=13,e.t0=e.catch(2),wx.hideLoading(),c=(null===e.t0||void 0===e.t0?void 0:e.t0.errMsg)||"获取验证码失败",wx.showToast({title:c,icon:"none",duration:1e3}),clearInterval(s);case 19:case"end":return e.stop()}}),e,null,[[2,13]])})));return function(t){return e.apply(this,arguments)}}());case 5:case"end":return o.stop()}}),o)})))()},handleLogin:(0,o.throttle)(function(){var e=a(n.default.mark((function e(t){var a,o,i,s,c,u,d,p,f,l,g,v,w,x,m,k,y,b,L,I;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("handleLogin",t),a=this.onLoadOptions,o=a.wecarId,i=void 0===o?"":o,s=a.scene,c=void 0===s?"":s,u=a.packageName,d=void 0===u?"":u,p=a.channel,t&&(r.default.report({4:i,26:"1",27:"1240",31:d,32:c,33:this.data.pageType,37:this.onLoadOptions}),h.report2("onLoginClick",p)),e.prev=3,wx.showLoading({mask:!0}),e.next=7,r.default.loginCar(i,c);case 7:return wx.hideLoading(),l=this.data,g=l.userInfo.phone,v=l.subscribed,w=l.activityInfo,x=w.activityNum,m=w.activityParamMap,k=void 0===m?{}:m,r.default.report({4:i,26:"1",27:"1150",31:d,32:c,33:v?"1":"0",37:this.onLoadOptions}),wx.showToast({title:"登录成功",icon:"success",duration:1e3}),this.updatecurProtocolVersion(),e.next=14,new Promise((function(e){return setTimeout(e,1e3)}));case 14:if(g){e.next=17;break}return this.setData({pageType:"phoneAuth"}),e.abrupt("return");case 17:if(null===(f=k[x])||void 0===f||!f.skipOfficialAccount){e.next=20;break}return this.navigateAfterLogin(),e.abrupt("return");case 20:v?this.navigateAfterLogin():(this.setData({pageType:"loginSuccess"}),this.postLoginSuccess(),this.onLoadOptions.channel),e.next=32;break;case 23:if(e.prev=23,e.t0=e.catch(3),r.default.report({4:i,26:"1",27:"1060",32:c,33:d,34:this.onLoadOptions,35:this.data.pageType}),wx.hideLoading(),y=e.t0||{},b=y.errCode,L=y.errMsg,I=void 0===L?"登录失败":L,330!==b){e.next=31;break}return wx.showModal({title:"登录失败",content:"当前账号绑定车辆数已达上限，请删除车辆后重新扫码绑定",showCancel:!1,confirmText:"前去管理",confirmColor:"#337efe",success:function(e){e.confirm&&wx.reLaunch({url:"/modules/car/pages/carlist/carlist"})}}),e.abrupt("return");case 31:this.setData({pageType:"showError",errMsg:I});case 32:case"end":return e.stop()}}),e,this,[[3,23]])})));return function(t){return e.apply(this,arguments)}}()),handleSetPhone:function(e){var t=this;return a(n.default.mark((function a(){var o,i,s,c,u,d,p,f,l,h,g,v,w,x,m;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=t.onLoadOptions,i=o.wecarId,s=void 0===i?"":i,c=o.scene,u=o.packageName,d=void 0===u?"":u,o.channel,p=e.currentTarget.dataset,f=p.codevalid,l=p.phonevalid,h=t.data,g=h.userInfo.phone,v=h.code,w=h.pageType,g&&v){n.next=6;break}return wx.showToast({title:g?"请输入验证码":"请输入手机号码",icon:"none",duration:1e3}),n.abrupt("return");case 6:if(f&&l){n.next=9;break}return wx.showToast({title:l?"请输入正确的验证码":"请输入正确的手机号码",icon:"none",duration:1e3}),n.abrupt("return");case 9:return r.default.report({4:s,26:"1",27:"1240",31:d,32:c,33:w,37:t.onLoadOptions}),n.prev=10,wx.showLoading({mask:!0}),n.next=14,r.default.setPhone(g,v);case 14:return wx.hideLoading(),wx.showToast({title:"手机号保存成功",icon:"success",duration:1e3}),t.updatecurProtocolVersion(),n.next=19,new Promise((function(e){return setTimeout(e,1e3)}));case 19:t.setData({pageType:"loginSuccess"}),t.postLoginSuccess(),n.next=27;break;case 23:n.prev=23,n.t0=n.catch(10),x=n.t0||{},m=x.errMsg,wx.showToast({title:m||"绑定手机号失败",icon:"none",duration:1e3});case 27:case"end":return n.stop()}}),a,null,[[10,23]])})))()},handleGetPhone:function(e){var t=this;return a(n.default.mark((function a(){var o,i,s,c,u,d,p,f,l,h,g,v,w,x,m;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=t.onLoadOptions,i=o.wecarId,s=void 0===i?"":i,c=o.scene,u=o.packageName,d=void 0===u?"":u,p=e.detail,f=p.encryptedData?"1":"0",r.default.report({4:s,26:"1",27:"1142",31:d,32:c,36:f,37:t.onLoadOptions}),p.encryptedData){n.next=8;break}return t.setData({pageType:"loginSuccess"}),t.postLoginSuccess(),n.abrupt("return");case 8:return l=p.encryptedData,h=p.iv,n.prev=9,wx.showLoading({mask:!0}),n.next=13,r.default.registerPhone(l,h,t.data.code);case 13:return wx.hideLoading(),wx.showToast({title:"手机号授权成功",icon:"success",duration:1e3}),n.next=17,new Promise((function(e){return setTimeout(e,1e3)}));case 17:return n.next=19,t.asyncSetData({pageType:"loginSuccess"});case 19:t.postLoginSuccess(),r.default.report({4:s,13:2,14:5,26:4,27:4001}),n.next=33;break;case 23:if(n.prev=23,n.t0=n.catch(9),wx.hideLoading(),g=n.t0||{},v=g.errCode,w=g.resData,x=void 0===w?{}:w,100!==v){n.next=30;break}return t.setData({pageType:"phoneEdit",phoneUsed:x.phone}),n.abrupt("return");case 30:m="绑定手机号失败",50===v&&(m="您已绑定该手机号"),wx.showToast({title:m,icon:"none",duration:1e3});case 33:case"end":return n.stop()}}),a,null,[[9,23]])})))()},handleGetUserProfile:function(){var e=this;return a(n.default.mark((function t(){var a,o,i,s,c,u,d,p,f,l,h,g,v,w;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.onLoadOptions,o=a.wecarId,i=void 0===o?"":o,s=a.scene,c=a.packageName,u=void 0===c?"":c,d=e.data.userInfo,p=d.phone,f=d.nickname,l=d.headImgUrl,r.default.report({4:i,26:"1",27:"1140",31:u,32:s,33:p,34:f,35:l,37:e.onLoadOptions}),t.next=5,new Promise((function(e){wx.getUserProfile({desc:"为向您提供更好的服务",complete:e})}));case 5:if(h=t.sent,g=h.userInfo){t.next=9;break}return t.abrupt("return");case 9:return v=g.nickName,w=g.avatarUrl,t.prev=10,wx.showLoading({mask:!0}),t.next=14,r.default.setUserInfo(v,w);case 14:return t.next=16,e.handleLogin();case 16:wx.hideLoading(),r.default.report({4:i,13:2,14:5,26:4,27:4001}),t.next=24;break;case 20:t.prev=20,t.t0=t.catch(10),wx.hideLoading(),wx.showToast({title:"登录失败",icon:"none",duration:1e3});case 24:case"end":return t.stop()}}),t,null,[[10,20]])})))()},handleGetUserInfo:function(e){var t=this;return a(n.default.mark((function a(){var o,i,s,c,u,d,p,f,l,h,g,v,w,x,m,k,y;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o=e.detail,i=o.errMsg,s=o.userInfo,u=(c=void 0===s?{}:s).nickName,d=c.avatarUrl,p=t.onLoadOptions,f=p.wecarId,l=void 0===f?"":f,h=p.scene,g=p.packageName,v=void 0===g?"":g,p.channel,w=t.data.userInfo,x=w.phone,m=w.nickname,k=w.headImgUrl,r.default.report({4:l,26:"1",27:"1140",31:v,32:h,33:x,34:m,35:k,37:t.onLoadOptions}),y=/fail/.test(i),r.default.report({4:l,26:"1",27:"1141",31:v,32:h,33:x,34:m,35:k,36:y?"0":"1",37:t.onLoadOptions}),!y){n.next=8;break}return n.abrupt("return");case 8:return n.prev=8,wx.showLoading({mask:!0}),n.next=12,r.default.setUserInfo(u,d);case 12:return n.next=14,t.handleLogin();case 14:wx.hideLoading(),r.default.report({4:l,13:2,14:5,26:4,27:4001}),n.next=22;break;case 18:n.prev=18,n.t0=n.catch(8),wx.hideLoading(),wx.showToast({title:"登录失败",icon:"none",duration:1e3});case 22:case"end":return n.stop()}}),a,null,[[8,18]])})))()},skipPhoneAuth:function(){var e=this.onLoadOptions,t=e.wecarId,n=void 0===t?"":t,a=e.scene,o=e.packageName,i=void 0===o?"":o;this.setData({pageType:"loginSuccess"}),this.postLoginSuccess(),r.default.report({4:n,26:"1",27:"1143",31:i,32:a,37:this.onLoadOptions})},handleFinish:function(){var e=this;return a(n.default.mark((function t(){var a,o,i,s,c,u,d,p;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.onLoadOptions,o=a.wecarId,i=void 0===o?"":o,s=a.scene,c=a.packageName,u=void 0===c?"":c,d=e.data.subscribed,r.default.report({4:i,26:"1",27:"1151",31:u,32:s,33:d?"1":"0",37:e.onLoadOptions}),d){t.next=10;break}return t.next=6,new Promise((function(e){wx.showModal({content:"关注公众号，即可获取新人大礼包及车辆服务提醒",confirmText:"去关注",cancelText:"暂不",confirmColor:"#337efe",cancelColor:"#337efe",success:e})}));case 6:if(p=t.sent,!p.confirm){t.next=10;break}return t.abrupt("return");case 10:e.navigateAfterLogin();case 11:case"end":return t.stop()}}),t)})))()},renderActivityInfo:function(){var e=this;return a(n.default.mark((function t(){var a,o,i,s,c,d,p,f,l,h;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.onLoadOptions.scene,o="",t.next=4,r.default.getCodeInfo(a);case 4:if(i=t.sent,s=i.extraData)try{c=JSON.parse(decodeURIComponent(s)),o=c.activityNum}catch(e){}return t.next=9,u.tms.getConfig("/mycar/carmp/activity",{});case 9:return d=t.sent,p=d.activityPageMap,f=void 0===p?{}:p,l=d.activityParamMap,h=void 0===l?{}:l,t.next=16,e.asyncSetData({activityInfo:{activityNum:o,activityPageMap:f,activityParamMap:h}});case 16:case"end":return t.stop()}}),t)})))()},navigateAfterLogin:function(){var e=this;return a(n.default.mark((function a(){var r,o,i,s,c,d,p,f,l,h;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:r=e.data,o=r.activityInfo,i=o.activityNum,s=o.activityPageMap,c=o.activityParamMap,d=r.packageName,p=void 0===d?"":d,f="/modules/car/index/index",l=t(t({},e.onLoadOptions),{},{from:"scanLoginCar"}),i&&(s[i]&&(f=s[i]),c[i]&&(l=t(t({},l),c[i]))),"com.tencent.wecarflow"===p&&(l=t(t({},l),{},{currentTab:1,amusementTab:"aiquting",wecarflowFrom:"car_iqt_login"})),h=u.tms.serialize(l),wx.reLaunch({url:"".concat(f,"?").concat(h)});case 7:case"end":return n.stop()}}),a)})))()},handleCheckChange:function(){this.setData({isCheck:!this.data.isCheck})},navProtocol:function(){wx.navigateTo({url:"/modules/me/pages/protocol/protocol"})},showProtocolToast:function(){wx.showToast({title:"请先同意腾讯我的车小程序协议与规则",icon:"none"})},fetchProtocolConfig:function(){return a(n.default.mark((function t(){var a,r,o,i,s,c,u;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"加载中..."}),t.prev=1,r=[a="/mycar/wecar/config"],t.next=6,p.post("marketing/config",{configPaths:r});case 6:return o=t.sent,i=o.resData,s=i.filter((function(e){return e.configPath===a})),c=e(s,1),u=c[0],wx.hideLoading(),t.abrupt("return",JSON.parse(u.configValue));case 13:return t.prev=13,t.t0=t.catch(1),l.error("FAQ fetchConfig Error:",t.t0),wx.hideLoading(),t.abrupt("return",null);case 18:case"end":return t.stop()}}),t,null,[[1,13]])})))()},checkProtocolConfig:function(){var e=this;return a(n.default.mark((function t(){var a,r;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.fetchProtocolConfig();case 2:a=t.sent,console.log("~~~logincar checkProtocolConfig",a),wx.setStorageSync("protocolConfig",a),(r=wx.getStorageSync("curProtocolVersion"))&&r===a.version?e.setData({showProtocol:!1,isCheck:!0}):e.setData({showProtocol:!0});case 7:case"end":return t.stop()}}),t)})))()},updatecurProtocolVersion:function(){var e=wx.getStorageSync("protocolConfig"),t=e&&e.version;console.log("updatecurProtocolVersion",t),wx.setStorageSync("curProtocolVersion",t)},onOfficialAccountClick:function(){var e=this.onLoadOptions.channel;h.report2("onOfficialAccountClick",e)},tmsAutoReport:!0,tmsReportEvents:[{name:"handleGetUserProfile",type:"bind:tap"},{name:"handleGetUserInfo",type:"bind:getuserinfo"},{name:"showUserinfoMask",type:"bind:tap"},{name:"handleGetPhone",type:"bind:getphonenumber"},{name:"skipPhoneAuth",type:"bind:tap"},{name:"showProtocolToast",type:"bind:tap"},{name:"handleCheckChange",type:"bind:tap"},{name:"navProtocol",type:"bind:tap"},{name:"handlePhoneChange",type:"bind:input"},{name:"handleCodeChange",type:"bind:input"},{name:"handleGetCode",type:"bind:tap"},{name:"handleSetPhone",type:"bind:tap"},{name:"onOfficialAccountClick",type:"bind:tap"},{name:"handleFinish",type:"catch:tap"},{name:"handleConfirmtap",type:"bind:confirmTap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/logincar/logincar.js'});require("modules/account/pages/logincar/logincar.js");$gwx0_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_12 || [];
function gz$gwx0_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'modal'])
Z([[7],[3,'showModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_12=true;
var x=['./modules/account/pages/logoff/logoff.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_12_1()
var tYC=_mz(z,'tms-overlay',['hideOnTap',0,'id',1,'show',1],[],e,s,gg)
_(r,tYC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/logoff/logoff.wxml'] = [$gwx0_XC_12, './modules/account/pages/logoff/logoff.wxml'];else __wxAppCode__['modules/account/pages/logoff/logoff.wxml'] = $gwx0_XC_12( './modules/account/pages/logoff/logoff.wxml' );
	;__wxRoute = "modules/account/pages/logoff/logoff";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/logoff/logoff.js";define("modules/account/pages/logoff/logoff.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../@babel/runtime/helpers/asyncToGenerator");getApp({allowDefault:!0});var a=getApp({allowDefault:!0}).tms;Page({data:{showModal:!1},onLoadOptions:{},onLoad:function(e){var a=this;return r(t.default.mark((function r(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a.onLoadOptions=e;case 1:case"end":return t.stop()}}),r)})))()},onShow:function(){return r(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},clickBtn:function(){var e=this;return r(t.default.mark((function r(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.setData({showModal:!0});case 1:case"end":return t.stop()}}),r)})))()},agree:function(){var e=this;return r(t.default.mark((function r(){var n,o,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.createRequest().doRequest("acct/deleteUser",{},"post");case 3:n=t.sent,o=n.errCode,s=n.errMsg,0===o?(wx.clearStorageSync(),wx.reLaunch({url:"/modules/account/pages/logoffstatus/logoffstatus"}),e.setData({showModal:!1})):e.retry(s),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),e.retry(t.t0);case 12:case"end":return t.stop()}}),r,null,[[0,9]])})))()},retry:function(e){wx.showToast({title:"操作失败，失败原因：".concat(e,"，请稍后重试"),icon:"error",duration:2e3})},onCancel:function(){this.setData({showModal:!1})},tmsAutoReport:!0,tmsReportEvents:[{name:"clickBtn",type:"catch:tap"},{name:"onCancel",type:"bind:tap"},{name:"agree",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/logoff/logoff.js'});require("modules/account/pages/logoff/logoff.js");$gwx0_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_13 || [];
function gz$gwx0_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'page'])
Z([1,false])
Z([3,'#fff'])
Z([3,'exit'])
Z(z[2])
Z([1,true])
Z(z[3])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFinish']]],[[2,'!'],[[7],[3,'isError']]]])
Z([[7],[3,'isFinish']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_13=true;
var x=['./modules/account/pages/logoffstatus/logoffstatus.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_13_1()
var b1C=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var o4C=_mz(z,'tms-navbar',['backBtnVisible',2,'backgroundColor',1,'bind:tapBtn',2,'customBackBtn',3,'customBackEvent',4,'frontColor',5],[],e,s,gg)
_(b1C,o4C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,8,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,9,e,s,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(r,b1C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/logoffstatus/logoffstatus.wxml'] = [$gwx0_XC_13, './modules/account/pages/logoffstatus/logoffstatus.wxml'];else __wxAppCode__['modules/account/pages/logoffstatus/logoffstatus.wxml'] = $gwx0_XC_13( './modules/account/pages/logoffstatus/logoffstatus.wxml' );
	;__wxRoute = "modules/account/pages/logoffstatus/logoffstatus";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/logoffstatus/logoffstatus.js";define("modules/account/pages/logoffstatus/logoffstatus.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("./logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}getApp({allowDefault:!0});Page({data:{logoffSuccess:!0,pageScrollTop:"",showNavBack:!0,isFinish:!1,isError:!1},onLoadOptions:{},onHide:function(){this.handlePageUnload()},handlePageUnload:function(){wx.exitMiniProgram()},onShow:function(){var n=this;return t(e.default.mark((function a(){return e.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:n.timer=setInterval(t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.default.getIsUserDeleted();case 3:e.sent.deleted&&(clearInterval(n.timer),n.setData({isFinish:!0})),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),clearInterval(n.timer);case 10:case"end":return e.stop()}}),t,null,[[0,7]])}))),2e3);case 1:case"end":return a.stop()}}),a)})))()},exit:function(){wx.exitMiniProgram()},tmsAutoReport:!0,tmsReportEvents:[{name:"exit",type:"bind:tapBtn"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/logoffstatus/logoffstatus.js'});require("modules/account/pages/logoffstatus/logoffstatus.js");$gwx0_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_14 || [];
function gz$gwx0_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_14=true;
var x=['./modules/account/pages/logouterror/logouterror.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/logouterror/logouterror.wxml'] = [$gwx0_XC_14, './modules/account/pages/logouterror/logouterror.wxml'];else __wxAppCode__['modules/account/pages/logouterror/logouterror.wxml'] = $gwx0_XC_14( './modules/account/pages/logouterror/logouterror.wxml' );
	;__wxRoute = "modules/account/pages/logouterror/logouterror";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/logouterror/logouterror.js";define("modules/account/pages/logouterror/logouterror.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onShareAppMessage:function(){return{title:""}},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/logouterror/logouterror.js'});require("modules/account/pages/logouterror/logouterror.js");$gwx0_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_15 || [];
function gz$gwx0_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_15=true;
var x=['./modules/account/pages/me/me.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_15_1()
var h7C=_n('tms-me')
_(r,h7C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/me/me.wxml'] = [$gwx0_XC_15, './modules/account/pages/me/me.wxml'];else __wxAppCode__['modules/account/pages/me/me.wxml'] = $gwx0_XC_15( './modules/account/pages/me/me.wxml' );
	;__wxRoute = "modules/account/pages/me/me";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/me/me.js";define("modules/account/pages/me/me.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../@babel/runtime/helpers/asyncToGenerator");var a=getApp({allowDefault:!0}),s=a.user_ed;Page({data:{flag:!0},onShow:function(){var e=this;return r(t.default.mark((function r(){var n,u,o,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.flag){t.next=8;break}return t.next=3,a.tms.createRequest().post("user/getinfo");case 3:n=t.sent,u=n.errCode,o=n.resData,i=void 0===o?{}:o,0===u&&s.dispatch({type:"userInfoUpdate",detail:{userNickName:i.nickname,userAvatarUrl:i.headImgUrl}});case 8:e.setData({flag:!1});case 9:case"end":return t.stop()}}),r)})))()},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/me/me.js'});require("modules/account/pages/me/me.js");$gwx0_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_16 || [];
function gz$gwx0_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'outer'])
Z([a,[3,'wrap '],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'phoneAuth']],[1,'show']]])
Z([[7],[3,'enableAgreePrivacyAuthorization']])
Z([[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z([3,'customCaptcha'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_16=true;
var x=['./modules/account/pages/phoneauth/phoneauth.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_16_1()
var c9C=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',2,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,3,e,s,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(o0C,aBD)
if(_oz(z,4,e,s,gg)){aBD.wxVkey=1
}
lAD.wxXCkey=1
aBD.wxXCkey=1
_(c9C,o0C)
_(r,c9C)
var tCD=_n('custom-captcha')
_rz(z,tCD,'id',5,e,s,gg)
_(r,tCD)
var eDD=_n('protocol-modal')
_(r,eDD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/phoneauth/phoneauth.wxml'] = [$gwx0_XC_16, './modules/account/pages/phoneauth/phoneauth.wxml'];else __wxAppCode__['modules/account/pages/phoneauth/phoneauth.wxml'] = $gwx0_XC_16( './modules/account/pages/phoneauth/phoneauth.wxml' );
	;__wxRoute = "modules/account/pages/phoneauth/phoneauth";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/phoneauth/phoneauth.js";define("modules/account/pages/phoneauth/phoneauth.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("./logic/Controller"));function a(e){return e&&e.__esModule?e:{default:e}}var r=getApp({allowDefault:!0}),o=null;Page({data:{enableAgreePrivacyAuthorization:r.globalData.enableAgreePrivacyAuthorization,pageType:"",code:"",countDown:"",wecarId:"",packageName:"",loginStatus:{},userInfo:{},loginUserInfo:{},errMsg:"授权失败",phoneUsed:""},onLoadOptions:{},onLoad:function(a){var r=this;return t(e.default.mark((function t(){var o,u,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r.onLoadOptions=a,o=r.onLoadOptions,u=o.wecarId,s=o.scene,i=o.packageName,c=void 0===i?"":i,wx.showLoading({mask:!0}),e.next=5,Promise.all([r.renderUserInfo(),r.renderLoginStatus()]);case 5:return wx.hideLoading(),e.next=8,r.updatePageType();case 8:n.default.report({4:u,26:"1",27:"1160",31:c,32:s,37:r.onLoadOptions});case 9:case"end":return e.stop()}}),t)})))()},updatePageType:function(){var n=this;return t(e.default.mark((function t(){var a,r,o,u,s,i,c,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=n.data,r=a.userInfo,o=r.phone,u=r.userId,s=a.loginStatus,i=void 0===s?{}:s,c=a.loginUserInfo,d=void 0===c?{}:c,null!=i&&i.isLoginUser){e.next=5;break}return e.next=4,n.asyncSetData({pageType:"showError",errMsg:"当前车辆未登录，请先登录"});case 4:return e.abrupt("return",e.sent);case 5:if((null==d?void 0:d.userid)!==u){e.next=13;break}if(!o){e.next=10;break}return e.next=9,n.asyncSetData({pageType:"authSuccess"});case 9:return e.abrupt("return",e.sent);case 10:return e.next=12,n.asyncSetData({pageType:"phoneAuth"});case 12:return e.abrupt("return",e.sent);case 13:return e.next=15,n.asyncSetData({pageType:"wrongUser"});case 15:case"end":return e.stop()}}),t)})))()},renderLoginStatus:function(){var a=this;return t(e.default.mark((function t(){var r,o,u,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.onLoadOptions,o=r.wecarId,u=r.packageName,e.next=3,n.default.getLoginUserInfo(o);case 3:return s=e.sent,i=s.loginStatus,c=s.userInfo,e.next=8,a.asyncSetData({wecarId:o,packageName:u,loginUserInfo:c,loginStatus:i});case 8:case"end":return e.stop()}}),t)})))()},renderUserInfo:function(){var a=this;return t(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getUserInfo();case 2:return r=e.sent,e.next=5,a.asyncSetData({userInfo:r});case 5:case"end":return e.stop()}}),t)})))()},asyncSetData:function(e){var t=this;return new Promise((function(n){return t.setData(e,n)}))},handleCodeChange:function(e){this.setData({code:e.detail.value})},handlePhoneChange:function(e){this.setData({"userInfo.phone":e.detail.value})},handleGetCode:function(a){var r=this;return t(e.default.mark((function u(){return e.default.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:if(a.currentTarget.dataset.valid){u.next=3;break}return u.abrupt("return");case 3:r.selectComponent("#customCaptcha").getCaptcha(function(){var a=t(e.default.mark((function t(a){var u,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({mask:!0}),u=r.data.userInfo.phone,e.prev=2,e.next=5,n.default.getVerifyCode(u,a);case 5:return wx.showToast({title:"验证码发送成功",icon:"success",duration:1e3}),s=60,wx.hideLoading(),e.next=10,r.asyncSetData({countDown:s});case 10:o=setInterval((function(){if((s-=1)>=0)return r.setData({countDown:s});clearInterval(o)}),1e3),e.next=19;break;case 13:e.prev=13,e.t0=e.catch(2),wx.hideLoading(),i=(null===e.t0||void 0===e.t0?void 0:e.t0.errMsg)||"获取验证码失败",wx.showToast({title:i,icon:"none",duration:1e3}),clearInterval(o);case 19:case"end":return e.stop()}}),t,null,[[2,13]])})));return function(e){return a.apply(this,arguments)}}());case 5:case"end":return u.stop()}}),u)})))()},handleSetPhone:function(a){var r=this;return t(e.default.mark((function t(){var o,u,s,i,c,d,p,l,f,h,g,v,w,x;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=r.onLoadOptions,u=o.wecarId,s=void 0===u?"":u,i=o.scene,c=o.packageName,d=void 0===c?"":c,p=a.currentTarget.dataset,l=p.codevalid,f=p.phonevalid,h=r.data,g=h.userInfo.phone,v=h.code,g&&v){e.next=5;break}return e.abrupt("return",wx.showToast({title:g?"请输入验证码":"请输入手机号码",icon:"none",duration:1e3}));case 5:if(l&&f){e.next=7;break}return e.abrupt("return",wx.showToast({title:f?"请输入正确的验证码":"请输入正确的手机号码",icon:"none",duration:1e3}));case 7:return e.prev=7,wx.showLoading({mask:!0}),e.next=11,n.default.setPhone(g,v);case 11:return e.next=13,n.default.notifyPhoneChange(i,s,d,1);case 13:return wx.hideLoading(),e.next=16,r.asyncSetData({pageType:"authSuccess"});case 16:n.default.report({4:s,26:"1",27:"1161",31:d,32:i,37:r.onLoadOptions}),e.next=23;break;case 19:e.prev=19,e.t0=e.catch(7),w=e.t0||{},x=w.errMsg,wx.showToast({title:x||"绑定手机号失败",icon:"none",duration:1e3});case 23:case"end":return e.stop()}}),t,null,[[7,19]])})))()},handleGetPhone:function(a){var r=this;return t(e.default.mark((function t(){var o,u,s,i,c,d,p,l,f,h,g,v,w,x;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=r.onLoadOptions,u=o.wecarId,s=void 0===u?"":u,i=o.scene,c=o.packageName,d=void 0===c?"":c,(p=a.detail).encryptedData){e.next=4;break}return e.abrupt("return");case 4:return l=p.encryptedData,f=p.iv,e.prev=5,wx.showLoading({mask:!0}),e.next=9,n.default.registerPhone(l,f,r.data.code);case 9:return e.next=11,n.default.notifyPhoneChange(i,s,d,1);case 11:return wx.hideLoading(),e.next=14,r.asyncSetData({pageType:"authSuccess"});case 14:n.default.report({4:s,26:"1",27:"1161",31:d,32:i,37:r.onLoadOptions}),e.next=26;break;case 17:if(e.prev=17,e.t0=e.catch(5),wx.hideLoading(),h=e.t0||{},g=h.errCode,v=h.resData,w=void 0===v?{}:v,100!==g){e.next=23;break}return e.abrupt("return",r.setData({pageType:"phoneEdit",phoneUsed:w.phone}));case 23:x="绑定手机号失败",50===g&&(x="您已绑定该手机号"),wx.showToast({title:x,icon:"none",duration:1e3});case 26:case"end":return e.stop()}}),t,null,[[5,17]])})))()},handleFinish:function(a){var r=this;return t(e.default.mark((function t(){var o,u,s,i,c,d,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:o=a.currentTarget.dataset.type,u=r.onLoadOptions,s=u.wecarId,i=void 0===s?"":s,c=u.packageName,d=void 0===c?"":c,p=u.scene,"fail"===o&&n.default.notifyPhoneChange(p,i,d,0),wx.reLaunch({url:"/modules/car/index/index"});case 4:case"end":return e.stop()}}),t)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"handleGetPhone",type:"bind:getphonenumber"},{name:"handleFinish",type:"catch:tap"},{name:"handlePhoneChange",type:"bind:input"},{name:"handleCodeChange",type:"bind:input"},{name:"handleGetCode",type:"bind:tap"},{name:"handleSetPhone",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/phoneauth/phoneauth.js'});require("modules/account/pages/phoneauth/phoneauth.js");$gwx0_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_17 || [];
function gz$gwx0_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_17=true;
var x=['./modules/account/pages/showresult/showresult.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/showresult/showresult.wxml'] = [$gwx0_XC_17, './modules/account/pages/showresult/showresult.wxml'];else __wxAppCode__['modules/account/pages/showresult/showresult.wxml'] = $gwx0_XC_17( './modules/account/pages/showresult/showresult.wxml' );
	;__wxRoute = "modules/account/pages/showresult/showresult";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/showresult/showresult.js";define("modules/account/pages/showresult/showresult.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp({allowDefault:!0});Page({data:{isIpx:t.tms.isIPX(),text:"",content:""},onLoad:function(t){var e=t.title,o=t.text,n=t.content;wx.setNavigationBarTitle({title:e}),this.setData({text:o,content:n})},goHome:function(){wx.redirectTo({url:"/modules/car/index/index"})},tmsAutoReport:!0,tmsReportEvents:[{name:"goHome",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/showresult/showresult.js'});require("modules/account/pages/showresult/showresult.js");$gwx0_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_18 || [];
function gz$gwx0_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_18=true;
var x=['./modules/account/pages/showsuccess/showsuccess.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/showsuccess/showsuccess.wxml'] = [$gwx0_XC_18, './modules/account/pages/showsuccess/showsuccess.wxml'];else __wxAppCode__['modules/account/pages/showsuccess/showsuccess.wxml'] = $gwx0_XC_18( './modules/account/pages/showsuccess/showsuccess.wxml' );
	;__wxRoute = "modules/account/pages/showsuccess/showsuccess";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/showsuccess/showsuccess.js";define("modules/account/pages/showsuccess/showsuccess.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="操作成功",n="#ffffff",o="#000000",i="操作成功",e="操作成功",a="确定",r="",c="page",d="";Page({data:{title:"",content:"",btnText:"",btnLink:"",linkType:"",wecarId:""},onLoad:function(l){var v=l.title,p=void 0===v?i:v,k=l.btnText,s=void 0===k?a:k,b=l.content,u=void 0===b?e:b,w=l.topTitle,T=void 0===w?t:w,f=l.topBg,g=void 0===f?n:f,x=l.topColor,C=void 0===x?o:x,L=l.btnLink,y=void 0===L?r:L,B=l.linkType,I=void 0===B?c:B,h=l.wecarId,m=void 0===h?d:h;wx.setNavigationBarTitle({title:T}),wx.setNavigationBarColor({frontColor:C,backgroundColor:g}),this.setData({title:p,btnText:s,content:u,btnLink:y,linkType:I,wecarId:m})},onButtonClick:function(){var t=this.data,n=t.linkType,o=t.btnLink,i=t.wecarId,e="".concat(o,"?wecarId=").concat(i);"page"===n?wx.reLaunch({url:e}):wx.switchTab({url:e})},tmsAutoReport:!0,tmsReportEvents:[{name:"onButtonClick",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/showsuccess/showsuccess.js'});require("modules/account/pages/showsuccess/showsuccess.js");$gwx0_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_19 || [];
function gz$gwx0_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'accountIsBind']],[1,true]])
Z([[2,'==='],[[7],[3,'accountIsBind']],[1,false]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_19=true;
var x=['./modules/account/pages/unbind/unbind.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_19_1()
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(r,fID)
if(_oz(z,1,e,s,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/unbind/unbind.wxml'] = [$gwx0_XC_19, './modules/account/pages/unbind/unbind.wxml'];else __wxAppCode__['modules/account/pages/unbind/unbind.wxml'] = $gwx0_XC_19( './modules/account/pages/unbind/unbind.wxml' );
	;__wxRoute = "modules/account/pages/unbind/unbind";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/unbind/unbind.js";define("modules/account/pages/unbind/unbind.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../logic/Controller"))&&t.__esModule?t:{default:t};var n;Page({data:{carFactory:"",accountIsBind:null},onLoad:function(t){var a=this;n=t.wecarid;var c=t.sceneid;e.default.report(e.default.ClickTmplMsgReporter.actionEvents.rmCarBind,n,e.default.ClickTmplMsgReporter.actionCategory),e.default.query(n,c).then((function(t){0!==t.state?1===t.state&&a.setData({carFactory:t.carmaker,accountIsBind:!0}):a.setData({accountIsBind:!1})})).catch((function(t){var n;!function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"操作失败";e.default.showResult({redirect:!0,title:"车主验证",text:n,content:t})}(null==t||null===(n=t.data)||void 0===n?void 0:n.errMsg,"解绑失败")}))},bindTap:function(){var t=this;e.default.unbind(n).then((function(){t.setData({accountIsBind:!1})})).catch((function(){e.default.showResult({title:"解绑车辆",text:"解绑失败"})}))},cancelClick:function(){wx.redirectTo({url:"/modules/car/index/index"})},okclick:function(){wx.redirectTo({url:"/modules/car/index/index"})},tmsAutoReport:!0,tmsReportEvents:[{name:"bindTap",type:"bind:tap"},{name:"cancelClick",type:"bind:tap"},{name:"okclick",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/unbind/unbind.js'});require("modules/account/pages/unbind/unbind.js");$gwx0_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_20 || [];
function gz$gwx0_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'pending']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_20=true;
var x=['./modules/account/pages/unlink/unlink.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_20_1()
var hKD=_v()
_(r,hKD)
if(_oz(z,0,e,s,gg)){hKD.wxVkey=1
}
hKD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/unlink/unlink.wxml'] = [$gwx0_XC_20, './modules/account/pages/unlink/unlink.wxml'];else __wxAppCode__['modules/account/pages/unlink/unlink.wxml'] = $gwx0_XC_20( './modules/account/pages/unlink/unlink.wxml' );
	;__wxRoute = "modules/account/pages/unlink/unlink";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/unlink/unlink.js";define("modules/account/pages/unlink/unlink.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("../../logic/Controller"));function a(e){return e&&e.__esModule?e:{default:e}}var o=getApp({allowDefault:!0}).tms.getLogManager(),i=n.default.hidePhoneCenter;Page({data:{title:"",displayPhone:"",pending:!0,linked:!1},wecarId:"",pageSrc:"",onloadOptions:{},logProm:null,onLoad:function(e){var t=e.wecarId,a=void 0===t?"":t,o=e.from;this.onloadOptions=e,"templateMsg"===o&&n.default.report(n.default.ClickTmplMsgReporter.actionEvents.rmLinkAccount,a,n.default.ClickTmplMsgReporter.actionCategory)},onShow:function(){var e=this.onloadOptions,t=e.vPhone,n=e.vName;e.wecarId?this.refreshUnionPage():this.setData({displayPhone:t,title:n,linked:!0,pending:!1})},refreshUnionPage:function(){var e=this,t=this.onloadOptions,a=t.wecarId,i=t.from;wx.showNavigationBarLoading(),this.setData({pending:!0});var r=n.default.getCachedLinkAccount();r&&r.wecarId===a&&r.isLinked&&(this.updateUnion(r),this.setData({linked:!0,pending:!1})),n.default.getLinkedCarAccount(a).then((function(t){wx.hideNavigationBarLoading();var n=null==t?void 0:t.isLinked;e.setData({linked:n,pending:!1}),n?e.updateUnion(t):"setting"===i&&wx.redirectTo({url:"/modules/account/pages/link/link?from=".concat("setting")})})).catch((function(e){wx.showToast({title:"同步数据失败",icon:"none"}),o.error(e)}))},updateUnion:function(e){if(e){var t=(null==e?void 0:e.vUserInfo)||{},n=t.brandName,a=void 0===n?"":n,o=t.modelName,r=void 0===o?"":o,c=t.vPhone,s=void 0===c?"":c,d="".concat(a).concat(r),l=s?i(s):"";this.setData({displayPhone:l,title:d})}},unbind:function(){var a,o=this.data.title,i=this.onloadOptions,r=i.wecarId,c=i.vName,s=i.from;wx.showModal({title:"提示",content:"解除账号关联后，你将无法使用".concat(o,"专享服务，确定要解除账号关联吗？"),confirmText:"确定",success:(a=t(e.default.mark((function t(a){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.confirm){e.next=20;break}if(wx.showLoading({title:"解除关联中",mask:!0}),e.prev=3,!r){e.next=9;break}return e.next=7,n.default.unlinkAccount(r,void 0);case 7:e.next=11;break;case 9:return e.next=11,n.default.unlinkAcct(c);case 11:return wx.showToast({title:"解除关联成功"}),e.next=14,new Promise((function(e){return setTimeout(e,1500)}));case 14:"setting"===s||"acctInfo"===s?wx.navigateBack():wx.redirectTo({url:"/modules/car/index/index"}),e.next=20;break;case 17:e.prev=17,e.t0=e.catch(3),wx.showToast({title:"解除关联失败",icon:"none"});case 20:case"end":return e.stop()}}),t,null,[[3,17]])}))),function(e){return a.apply(this,arguments)})})},goHome:function(){wx.redirectTo({url:"/modules/car/index/index"})},tmsAutoReport:!0,tmsReportEvents:[{name:"unbind",type:"bind:tap"},{name:"goHome",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/unlink/unlink.js'});require("modules/account/pages/unlink/unlink.js");$gwx0_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_21 || [];
function gz$gwx0_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'submitInfo'])
Z([3,'onReportPageTouch'])
Z([a,[3,'phone__item '],[[2,'?:'],[[7],[3,'showSubmitBtn']],[1,'border__bottom'],[1,'']]])
Z([3,'item__content'])
Z([3,'item__content__body'])
Z([[2,'!'],[[7],[3,'showSubmitBtn']]])
Z([[7],[3,'showSubmitBtn']])
Z([[7],[3,'showClearBtn']])
Z(z[6])
Z(z[6])
Z(z[5])
Z([3,'customCaptcha'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_21=true;
var x=['./modules/account/pages/updatephone/updatephone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_21_1()
var cMD=_n('form')
_rz(z,cMD,'bindsubmit',0,e,s,gg)
var tQD=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var eRD=_n('view')
_rz(z,eRD,'class',3,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',4,e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,5,e,s,gg)){xUD.wxVkey=1
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,6,e,s,gg)){oVD.wxVkey=1
}
xUD.wxXCkey=1
oVD.wxXCkey=1
_(eRD,oTD)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,7,e,s,gg)){bSD.wxVkey=1
}
bSD.wxXCkey=1
_(tQD,eRD)
_(cMD,tQD)
var oND=_v()
_(cMD,oND)
if(_oz(z,8,e,s,gg)){oND.wxVkey=1
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,9,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(cMD,aPD)
if(_oz(z,10,e,s,gg)){aPD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
aPD.wxXCkey=1
_(r,cMD)
var fWD=_n('custom-captcha')
_rz(z,fWD,'id',11,e,s,gg)
_(r,fWD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/updatephone/updatephone.wxml'] = [$gwx0_XC_21, './modules/account/pages/updatephone/updatephone.wxml'];else __wxAppCode__['modules/account/pages/updatephone/updatephone.wxml'] = $gwx0_XC_21( './modules/account/pages/updatephone/updatephone.wxml' );
	;__wxRoute = "modules/account/pages/updatephone/updatephone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/updatephone/updatephone.js";define("modules/account/pages/updatephone/updatephone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../logic/UserPhone"))&&t.__esModule?t:{default:t};var n=getApp({allowDefault:!0}),a=1,i=3,o={park:"停车",highway:"高速",refuel:"加油"};Page({data:{isIPX:n.tms.isIPX(),ipxClass:n.tms.isIPX()?"view__ipx":"",phone:"",showSubmitBtn:!1,showClearBtn:!1,disabledGetCodeBtn:!0,submitBtn:!1,btnText:"获取验证码",userInputObj:{phoneno:"",authcode:""}},timer:null,onLoad:function(){var t=this;e.default.getUserPhone().then((function(e){t.setData({phone:e,"userInputObj.phoneno":e,disabledGetCodeBtn:!1})}))},updatePhone:function(){var t=this;wx.showLoading(),e.default.canModifyPhone().then((function(e){wx.hideLoading(),e.canModify?t.setData({showSubmitBtn:!0}):t.showInfoModal(e.serviceStatus)})).catch((function(e){wx.hideLoading(),t.handleModifyErr(e,"暂时不能修改手机号")}))},showInfoModal:function(){var t,e,n,s,u=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},d=u.highway===i;if(d)t="此手机号正处于开通智慧高速服务人工审核环节，请等待审核结果后重试",e="确定",s=!1;else{var h=Object.keys(u).filter((function(t){return u[t]===a})),r=h.map((function(t){return o[t]})).join("、");t="此手机号已开通".concat(r,"服务，修改手机号需要您先关闭这些服务"),e="去关闭",s=!0,n=function(){wx.navigateTo({url:"/modules/car/pages/carlist/carlist"})}}wx.showModal({content:t,confirmText:e,showCancel:s,title:"服务提示",confirmColor:"#1569f3",success:function(t){t.confirm&&"function"==typeof n&&n()}})},clearInput:function(){this.setData({submitBtn:!1,showClearBtn:!1,disabledGetCodeBtn:!0,userInputObj:{phoneno:"",authcode:""}})},phoneInput:function(t){var e=t.detail.value,a=e.length;if(this.setData({"userInputObj.phoneno":e}),this.userInputCheck(),a>0&&!this.data.showClearBtn&&this.setData({showClearBtn:!0}),n.tms.isValidPhone(e))this.setData({disabledGetCodeBtn:!1});else{if(this.data.disabledGetCodeBtn)return;this.setData({disabledGetCodeBtn:!0})}},codeInput:function(t){var e=t.detail.value;this.setData({"userInputObj.authcode":e}),this.userInputCheck()},inputFocus:function(t){t.detail.value&&this.setData({showClearBtn:!0})},getCodeTap:function(){var t=this;if(!this.data.disabledGetCodeBtn&&!this.timer){if(this.data.phone===this.data.userInputObj.phoneno)return void wx.showToast({title:"手机号未做更改",image:"./fail.png",duration:2e3});this.selectComponent("#customCaptcha").getCaptcha((function(n){t.timer=!0;var a=60,i="".concat(a-=1," s");e.default.getVerifyCode(t.data.userInputObj.phoneno,n).then((function(){wx.showToast({title:"验证码已发送",icon:"none"}),t.setData({btnText:i}),t.timer=setInterval((function(){a?i="".concat(a-=1," s"):(i="重新获取",clearInterval(t.timer),t.timer=null),t.setData({btnText:i})}),1e3)})).catch((function(e){var n=(null==e?void 0:e.errMsg)||"请稍后重试";wx.showToast({title:n,icon:"none"}),t.setData({btnText:"重新获取"}),t.timer=null}))}))}},userInputCheck:function(){var t=this.data.userInputObj,e=t.phoneno,a=t.authcode;this.setData({submitBtn:n.tms.isValidPhone(e)&&n.tms.isValidAuthCode(a)})},submitInfo:function(){var t=this;this.data.submitBtn&&(this.setData({submitBtn:!1}),wx.showLoading({title:"提交中..."}),e.default.canModifyPhone().then((function(n){if(n.canModify){var a=t.data.userInputObj||{},i=a.phoneno,o=a.authcode;return e.default.modifyPhone(i,o).then((function(){wx.hideLoading(),wx.navigateBack()}))}return wx.hideLoading(),t.showInfoModal(n.serviceStatus),null})).catch((function(e){wx.hideLoading(),t.setData({submitBtn:!0}),t.handleModifyErr(e)})))},handleModifyErr:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"未知原因",n=(null==t?void 0:t.errMsg)||e;wx.showModal({content:n,title:"修改失败",showCancel:!1})},tmsAutoReport:!0,tmsReportEvents:[{name:"submitInfo",type:"bind:submit"},{name:"phoneInput",type:"bind:input"},{name:"inputFocus",type:"bind:focus"},{name:"clearInput",type:"bind:tap"},{name:"codeInput",type:"bind:input"},{name:"getCodeTap",type:"bind:tap"},{name:"updatePhone",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/updatephone/updatephone.js'});require("modules/account/pages/updatephone/updatephone.js");