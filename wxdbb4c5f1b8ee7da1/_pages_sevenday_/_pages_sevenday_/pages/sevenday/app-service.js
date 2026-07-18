var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/sevenday/detail/index.json'] = {"navigationBarTitleText":"","enablePullDownRefresh":true,"backgroundColor":"#566","usingComponents":{}};
		__wxAppCode__['pages/sevenday/home/index.json'] = {"navigationBarTitleText":"猫眼表白墙","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/sevenday/mine/index.json'] = {"navigationBarTitleText":"团圆卡","backgroundColor":"#566","usingComponents":{}};
		__wxAppCode__['pages/sevenday/myprofession/index.json'] = {"navigationBarTitleText":"我要表白","disableScroll":true,"usingComponents":{}};
		__wxAppCode__['pages/sevenday/release/index.json'] = {"navigationBarTitleText":"我要表白","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/sevenday/detail/index.wxml"]=["./footer.wxml","./pages/sevenday/tpl/sevenDay/_expressCard.wxml","./pages/sevenday/tpl/sevenDay/_moneyModal.wxml",];__WXML_DEP__["./pages/sevenday/home/index.wxml"]=["./footer.wxml","./pages/sevenday/tpl/sevenDay/_expressCard.wxml","./pages/sevenday/tpl/sevenDay/_moneyModal.wxml","./pages/sevenday/tpl/sevenDay/_ruleModal.wxml","./pages/sevenday/tpl/sevenDay/seven-day-tab-bar.wxml",];__WXML_DEP__["./pages/sevenday/mine/index.wxml"]=["./footer.wxml","./pages/sevenday/tpl/sevenDay/_expressCard.wxml","./pages/sevenday/tpl/sevenDay/_moneyModal.wxml","./pages/sevenday/tpl/sevenDay/seven-day-tab-bar.wxml",];__WXML_DEP__["./pages/sevenday/myprofession/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/sevenday/release/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30 || [];
function gz$gwx30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_1)return __WXML_GLOBAL__.ops_cached.$gwx30_1
__WXML_GLOBAL__.ops_cached.$gwx30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'express-card'])
Z([3,'gotoDetail'])
Z([a,[3,'sd-item '],[[2,'&&'],[[7],[3,'horizontal']],[1,'sd-item-horizontal']]])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isAdvert']],[[6],[[7],[3,'item']],[3,'_id']],[[6],[[7],[3,'item']],[3,'id']]])
Z([[2,'?:'],[[7],[3,'horizontal']],[1,'b_movie_nok26k9n_mc'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isAdvert']],[1,'b_movie_d3chbdfx_mc'],[1,'']]])
Z([a,[3,'{cardid:\x27'],[[6],[[7],[3,'item']],[3,'_id']],[3,'\x27}']])
Z([3,'image-box'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[7],[3,'horizontal']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isAdvert']],[[6],[[6],[[7],[3,'item']],[3,'picUrls']],[1,0]],[[2,'+'],[[6],[[6],[[7],[3,'item']],[3,'picUrls']],[1,0]],[1,'@100w']]],[1,'']],[3,')']])
Z([[2,'!'],[[7],[3,'horizontal']]])
Z([[7],[3,'isAdmin']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'tabIndex']],[1,1]],[[2,'!'],[[6],[[7],[3,'item']],[3,'isAdvert']]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isAdvert']],[[2,'!'],[[7],[3,'horizontal']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'isAdvert']]],[[6],[[6],[[7],[3,'activityData']],[3,'indexList']],[3,'rankTipSwitch']]],[[7],[3,'rankFlag']]],[[6],[[7],[3,'item']],[3,'rank']]],[[2,'>'],[[6],[[7],[3,'item']],[3,'rank']],[1,0]]],[[2,'<='],[[6],[[7],[3,'item']],[3,'rank']],[[7],[3,'rankNum']]]],[[6],[[7],[3,'activityData']],[3,'indexList']]],[[6],[[6],[[7],[3,'activityData']],[3,'indexList']],[3,'rankTip']]])
Z(z[11])
Z([[2,'&&'],[[2,'!'],[[7],[3,'horizontal']]],[[6],[[7],[3,'item']],[3,'content']]])
Z([3,'sd-bottom'])
Z([[2,'!'],[[7],[3,'isAdmin']]])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx30_1);return __WXML_GLOBAL__.ops_cached.$gwx30_1
}
function gz$gwx30_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_2)return __WXML_GLOBAL__.ops_cached.$gwx30_2
__WXML_GLOBAL__.ops_cached.$gwx30_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'money-modal'])
Z([[7],[3,'showModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_2);return __WXML_GLOBAL__.ops_cached.$gwx30_2
}
function gz$gwx30_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_3)return __WXML_GLOBAL__.ops_cached.$gwx30_3
__WXML_GLOBAL__.ops_cached.$gwx30_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rule-modal'])
Z([[7],[3,'showRuleModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_3);return __WXML_GLOBAL__.ops_cached.$gwx30_3
}
function gz$gwx30_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_4)return __WXML_GLOBAL__.ops_cached.$gwx30_4
__WXML_GLOBAL__.ops_cached.$gwx30_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seven-day-tab-bar'])
Z([3,'collectFormId'])
Z([3,'createProfess'])
Z([3,'clear-button-style sd-center'])
Z([3,'submit'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[6],[[6],[[7],[3,'activityData']],[3,'indexList']],[3,'firstLoginGuide']],[[2,'!=='],[[6],[[6],[[6],[[7],[3,'activityData']],[3,'indexList']],[3,'firstLoginGuide']],[3,'length']],[1,0]]]],[[7],[3,'isFirstEnter']]],[[6],[[6],[[7],[3,'activityData']],[3,'indexList']],[3,'shareCouponTip']]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_4);return __WXML_GLOBAL__.ops_cached.$gwx30_4
}
__WXML_GLOBAL__.ops_set.$gwx30=z;
__WXML_GLOBAL__.ops_init.$gwx30=true;
var nv_require=function(){var nnm={"p_./pages/sevenday/scripts/_getPropSafely.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/sevenday/detail/index.wxml']={};
f_['./pages/sevenday/detail/index.wxml']['getProp'] =f_['./pages/sevenday/scripts/_getPropSafely.wxs'] || nv_require("p_./pages/sevenday/scripts/_getPropSafely.wxs");
f_['./pages/sevenday/detail/index.wxml']['getProp']();

f_['./pages/sevenday/home/index.wxml']={};
f_['./pages/sevenday/home/index.wxml']['getProp'] =f_['./pages/sevenday/scripts/_getPropSafely.wxs'] || nv_require("p_./pages/sevenday/scripts/_getPropSafely.wxs");
f_['./pages/sevenday/home/index.wxml']['getProp']();

f_['./pages/sevenday/scripts/_getPropSafely.wxs'] = nv_require("p_./pages/sevenday/scripts/_getPropSafely.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_getPropSafely(nv_path,nv_obj,nv_defaultValue){nv_defaultValue=undefined===nv_defaultValue?null:nv_defaultValue;var nv_paths = nv_path.nv_split('.');return(nv_paths.nv_reduce((function (nv_prev,nv_curr){return((nv_prev && nv_prev[((nt_0=(nv_curr),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))]) ? nv_prev[((nt_1=(nv_curr),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))]:nv_defaultValue)}),nv_obj))};function nv_getProcessDesc(nv_processState,nv_configName,nv_obj,nv_defaultValue){var nv_result;var nv_desc = (nv_processState === '0' ? 'zero':nv_processState === '1' ? 'lack':'full') + nv_configName;var nv_path = 'progressBar.' + nv_desc;nv_result = nv_getPropSafely(nv_path,nv_obj,nv_defaultValue);return(nv_result)};nv_module.nv_exports = ({nv_message:'msg',nv_getPropSafely:nv_getPropSafely,nv_getProcessDesc:nv_getProcessDesc,});return nv_module.nv_exports;}

var x=['./pages/sevenday/tpl/sevenDay/_expressCard.wxml','./pages/sevenday/tpl/sevenDay/_moneyModal.wxml','./pages/sevenday/tpl/sevenDay/_ruleModal.wxml','./pages/sevenday/tpl/sevenDay/seven-day-tab-bar.wxml'];d_[x[0]]={}
d_[x[0]]["express-card"]=function(e,s,r,gg){
var z=gz$gwx30_1()
var b=x[0]+':express-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/sevenday/tpl/sevenDay/_expressCard.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-id',2,'data-val_bid',3,'data-val_lab',4],[],e,s,gg)
var oD=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var cI=_n('view')
var oJ=_v()
_(cI,oJ)
if(_oz(z,8,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,9,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oD,cI)
var fE=_v()
_(oD,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,12,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(oD,oH)
if(_oz(z,13,e,s,gg)){oH.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,14,e,s,gg)){xC.wxVkey=1
}
var aL=_n('view')
_rz(z,aL,'class',15,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,16,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,17,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oB,aL)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["money-modal"]=function(e,s,r,gg){
var z=gz$gwx30_2()
var b=x[1]+':money-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/sevenday/tpl/sevenDay/_moneyModal.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx30_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["rule-modal"]=function(e,s,r,gg){
var z=gz$gwx30_3()
var b=x[2]+':rule-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/sevenday/tpl/sevenDay/_ruleModal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx30_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["seven-day-tab-bar"]=function(e,s,r,gg){
var z=gz$gwx30_4()
var b=x[3]+':seven-day-tab-bar'
r.wxVkey=b
gg.f=$gdc(f_["./pages/sevenday/tpl/sevenDay/seven-day-tab-bar.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'form',['reportSubmit',-1,'bindsubmit',1],[],e,s,gg)
var xC=_mz(z,'button',['bindtap',2,'class',1,'formType',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx30_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/tpl/sevenDay/_expressCard.wxml'] = [$gwx30, './pages/sevenday/tpl/sevenDay/_expressCard.wxml'];else __wxAppCode__['pages/sevenday/tpl/sevenDay/_expressCard.wxml'] = $gwx30( './pages/sevenday/tpl/sevenDay/_expressCard.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/tpl/sevenDay/_moneyModal.wxml'] = [$gwx30, './pages/sevenday/tpl/sevenDay/_moneyModal.wxml'];else __wxAppCode__['pages/sevenday/tpl/sevenDay/_moneyModal.wxml'] = $gwx30( './pages/sevenday/tpl/sevenDay/_moneyModal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/tpl/sevenDay/_ruleModal.wxml'] = [$gwx30, './pages/sevenday/tpl/sevenDay/_ruleModal.wxml'];else __wxAppCode__['pages/sevenday/tpl/sevenDay/_ruleModal.wxml'] = $gwx30( './pages/sevenday/tpl/sevenDay/_ruleModal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/tpl/sevenDay/seven-day-tab-bar.wxml'] = [$gwx30, './pages/sevenday/tpl/sevenDay/seven-day-tab-bar.wxml'];else __wxAppCode__['pages/sevenday/tpl/sevenDay/seven-day-tab-bar.wxml'] = $gwx30( './pages/sevenday/tpl/sevenDay/seven-day-tab-bar.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/sevenday/scripts/_canvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},n=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),r=function(){function r(t,e){(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")})(this,r),this.options=e,this.page=t,this.canvas=e.canvasId,this.ctx=wx.createCanvasContext(e.canvasId),this.formatImgsInfoArr=[],this.canDraw=!1,this.canvasHeight=1334,this.canvasWidth=750,this.extraData=!1,this.preDrawContentArr=[],this.renderElementLength=0,this.drawComplate=!1,this.observeFun=null,this.drawComplateCount=-1,this.setCanvasMeasure(this.canvasWidth,this.canvasHeight),this.initAllImageInfo(),this.getAllImgInfo()}return n(r,[{key:"setCanvasMeasure",value:function(t,e){this.page.setData({canvasHeight:e,canvasWidth:t})}},{key:"setExtraData",value:function(t){var n=this,r=function(){if(Array.isArray(t))for(var r=0,a=t.length;r<a;r++)!function(e,r){n.renderElementLength+=1,"text"===t[e].drawType||"rect"===t[e].drawType?n.drawController(t[e]):"image"===t[e].drawType&&n.downloadPromise(t[e].url).then((function(r){t[e].path=r.tempFilePath,n.drawController(t[e])}))}(r);else"object"===(void 0===t?"undefined":e(t))?n.drawController(t):n.extraData=!1};this.drawComplate?r():this.observeFun=r}},{key:"getTextWidth",value:function(t){return this.ctx.measureText(t)}},{key:"initAllImageInfo",value:function(){for(var t=this.options.imgArr,e=void 0===t?[]:t,n=0,r=(e=this.sort(e)).length;n<r;n++)this.formatImgsInfoArr.push(this.formatImageInfo(e[n]))}},{key:"formatImageInfo",value:function(e){var n=this;return new Promise((function(r,a){n.downloadPromise(e.url).then((function(n){wx.getImageInfo({src:n.tempFilePath,success:function(n){r(t({},e,n,{height:e.height||n.height,width:e.width||n.width}))},fail:function(t){a(t)}})}))}))}},{key:"getAllImgInfo",value:function(){var t=this;Promise.all(this.formatImgsInfoArr).then((function(e){t.canDraw=!0,t.formatImgsInfoArr=e,t.initCanvas()})).catch((function(e){t.page.toast("网络开小差了")}))}},{key:"initCanvas",value:function(){var t=this,e=this.options.useBgImage,n=e?this.formatImgsInfoArr.pop():this.options,r=n.path,a=n.height,i=void 0===a?1334:a,o=n.width,s=void 0===o?750:o;this.canvasHeight=i,this.canvasWidth=s,this.page.setData({canvasHeight:i,canvasWidth:s},(function(){e?t.drawImage(r,0,0,s,i):t.drawRect(0,0,s,i),t.drawMainContent()}))}},{key:"drawMainContent",value:function(){var t=this,e=this.options,n=e.textArr,r=void 0===n?[]:n,a=e.rectArr,i=void 0===a?[]:a;this.preDrawContentArr=this.sort(this.formatImgsInfoArr.concat(r).concat(i),!0),this.renderElementLength=this.preDrawContentArr.length;for(var o=0,s=this.preDrawContentArr.length;o<s;o++)!function(e,n){if(t.preDrawContentArr[e].$D||(t.drawController(t.preDrawContentArr[e]),t.preDrawContentArr[e].$D=!0),e===n-1)var r=setInterval((function(){t.drawComplateCount===n&&(t.observeFun&&t.observeFun(),t.drawComplate=!0,clearInterval(r),r=null)}),10)}(o,s)}},{key:"drawController",value:function(t){var e=t.drawType,n=t.url,r=t.path,a=t.x,i=t.y,o=t.width,s=t.height,h=t.text,c=t.color,l=t.avatar,u=t.radius,f=t.bgColor,d=t.tlr,v=void 0===d?0:d,g=t.trr,m=void 0===g?0:g,x=t.blr,w=void 0===x?0:x,p=t.brr,I=void 0===p?0:p;"image"===e&&n&&r&&(l?this.drawArcImage(r,a,i,u,c):this.drawImage(r,a,i,o,s)),"text"===e&&h&&c&&this.drawText(t),"rect"===e&&o&&s&&this.drawRect(a,i,o,s,c,f,u,v,m,w,I)}},{key:"generateImage",value:function(){var t=this;return new Promise((function(e,n){t.ctx.draw(!0,setTimeout((function(){wx.canvasToTempFilePath({canvasId:t.canvas,y:1,success:function(n){t.page.loading(!1),e(n.tempFilePath)},fail:function(t){n(t)}})}),300))}))}},{key:"draw",value:function(){var t=this;return new Promise((function(e,n){var r=setInterval((function(){t.drawComplateCount===t.renderElementLength&&(t.generateImage().then((function(t){e(t)})),clearInterval(r),r=null)}),10);setTimeout((function(){n("timeout"),t.page.loading(!1),r&&t.page.toast("网络超时，请重试"),r&&clearInterval(r),r=null}),t.options.timeout||5e3)}))}},{key:"downloadPromise",value:function(t){return new Promise((function(e,n){wx.downloadFile({url:t.replace(/^(http:\/\/)/g,"https://"),success:function(t){e(t)},fail:function(t){n("downloadFailed")}})}))}},{key:"drawImage",value:function(t){for(var e,n=arguments.length,r=Array(n>1?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];(e=this.ctx).drawImage.apply(e,[t].concat(r)),this.ctx.draw(!0),this.drawComplateCount+=1}},{key:"drawArcImage",value:function(t,e,n,r){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"#000";this.ctx.save(),this.ctx.beginPath(),this.ctx.setLineWidth(2),this.ctx.arc(e,n,r,0,2*Math.PI),this.ctx.setStrokeStyle(a),this.ctx.stroke(),this.ctx.clip(),this.ctx.drawImage(t,e-r,n-r,2*r,2*r),this.ctx.draw(!0),this.ctx.restore(),this.drawComplateCount+=1}},{key:"drawRect",value:function(t,e,n,r){for(var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"#fff",i=arguments.length>5&&void 0!==arguments[5]?arguments[5]:"#fff",o=arguments.length,s=Array(o>6?o-6:0),h=6;h<o;h++)s[h-6]=arguments[h];var c=s[0],l=s[1],u=s[2],f=s[3],d=s[4];this.ctx.setFillStyle(i),this.ctx.beginPath(),this.ctx.moveTo(t+(c||l||0),e),c||u?this.ctx.lineTo(t+n-(c||u),e):this.ctx.lineTo(t+n,e),(c||u)&&this.ctx.arc(t+n-(c||u),e+(c||u),c||u,1.5*Math.PI,2*Math.PI,!1),c||d?this.ctx.lineTo(t+n,e+r-(c||d)):this.ctx.lineTo(t+n,e+r),(c||d)&&this.ctx.arc(t+n-(c||d),e+r-(c||d),c||d,0,.5*Math.PI,!1),c||f?this.ctx.lineTo(t+(c||f),e+r):this.ctx.lineTo(t,e+r),(c||f)&&this.ctx.arc(t+(c||f),e+r-(c||f),c||f,.5*Math.PI,Math.PI,!1),c||l?this.ctx.lineTo(t,e+(c||l)):this.ctx.lineTo(t,e),(c||l)&&this.ctx.arc(t+(c||l),e+(c||l),c||l,Math.PI,1.5*Math.PI,!1),this.ctx.fill(),this.ctx.setLineWidth(0),this.ctx.setStrokeStyle(a),this.ctx.stroke(),this.ctx.draw(!0),this.drawComplateCount+=1}},{key:"drawCircle",value:function(){}},{key:"drawText",value:function(t){var e=t.text,n=t.fontSize,r=void 0===n?20:n,a=t.x,i=void 0===a?0:a,o=t.y,s=void 0===o?0:o,h=t.color,c=void 0===h?"#000":h,l=t.textAlign,u=void 0===l?"center":l,f=t.padding,d=t.lineHeight,v=void 0===d?10:d;if(this.ctx.setTextAlign(u),this.ctx.setFontSize(r),this.ctx.setFillStyle(c),this.ctx.setTextBaseline("top"),/(.*\$\{(.*)\}\$)/.test(e)){for(var g=/(.*\$\{(.*)\}\$)/.exec(e)[2],m=" ",x=0;x<g;x++)m+=" ";e=e.replace(/\$\{(.*)\}\$/,m)}if(f)for(var w=this.canvasWidth-2*f,p=Math.floor(w/r),I=Math.ceil(e.length/p),y=0;y<I;y++)this.ctx.fillText(e.substring(y*p,(y+1)*p),f,y>0?s+y*(r+v):s);else this.ctx.fillText(e,i,s);this.ctx.draw(!0),this.drawComplateCount+=1}},{key:"sort",value:function(t,e){for(var n=void 0,r=1;r<t.length;r++)for(var a=r-1;a>=0;a--)e?Number(t[a+1].zIndex)<Number(t[a].zIndex)&&(n=t[a+1],t[a+1]=t[a],t[a]=n):Number(t[a+1].zIndex)>Number(t[a].zIndex)&&(n=t[a+1],t[a+1]=t[a],t[a]=n);return t}},{key:"gaussBlur",value:function(t){var e,n,r,a,i,o,s,h,c,l,u=t.data,f=t.width,d=t.height,v=[],g=0;for(o=1/(5*Math.sqrt(2*Math.PI)),i=-.02,s=0,e=-10;e<=10;e++,s++)a=o*Math.exp(i*e*e),v[s]=a,g+=a;for(s=0,l=v.length;s<l;s++)v[s]/=g;for(n=0;n<d;n++)for(e=0;e<f;e++){for(r=a=i=o=0,g=0,h=-10;h<=10;h++)(c=e+h)>=0&&c<f&&(r+=u[s=4*(n*f+c)]*v[h+10],a+=u[s+1]*v[h+10],i+=u[s+2]*v[h+10],g+=v[h+10]);u[s=4*(n*f+e)]=r/g,u[s+1]=a/g,u[s+2]=i/g}for(e=0;e<f;e++)for(n=0;n<d;n++){for(r=a=i=o=0,g=0,h=-10;h<=10;h++)(c=n+h)>=0&&c<d&&(r+=u[s=4*(c*f+e)]*v[h+10],a+=u[s+1]*v[h+10],i+=u[s+2]*v[h+10],g+=v[h+10]);u[s=4*(n*f+e)]=r/g,u[s+1]=a/g,u[s+2]=i/g}return t}}]),r}();exports.default=r}();
},{isPage:false,isComponent:false,currentFile:'pages/sevenday/scripts/_canvas.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/sevenday/scripts/getclouddata.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function a(n,i){try{var c=t[n](i),o=c.value}catch(e){return void r(e)}if(!c.done)return Promise.resolve(o).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(o)}("next")}))}}Object.defineProperty(exports,"__esModule",{value:!0});var t,r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e},a=require("../../../scripts/cloud"),n=(t=a)&&t.__esModule?t:{default:t},i=(n.default.db.command,getApp()),c={getCloudData:function(e){return new Promise((function(t,r){var a=e.options.id,c="activity-data-"+a,o=i.store.get(c);(!o.updateTime||o.updateTime&&o.updateTime+3e5<(new Date).getTime())&&(o=void 0),o?(e.dealCloudData(o),t(o)):n.default.db.collection("activity-data").doc(a).get().then((function(t){t.updateTime=(new Date).getTime(),"document.get:ok"==t.errMsg&&(i.store.set(c,t),e.dealCloudData(t))}))}))},getServerData:function(e){return n.default.db.collection("activity-data-server").where({_id:e}).get()},getApprove:function(e,t){var a=i.$user.openId,c=[];return e.forEach((function(e){c=c.concat([n.default.db.collection("activity-data-ad-avatar").where({id:e._id}).count(),n.default.db.collection("activity-data-ad-avatar").where({_openid:a,id:e._id}).count()])})),Promise.all(c).then((function(t){if(t){var a=0;return e.map((function(e){var n=r({},e,{approve:t[a].total,isApproved:t[a+1].total});return a+=2,n}))}}))},getAdvertCards:function(t,r){var a=this;return e(regeneratorRuntime.mark((function e(){var i,c,o,u;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.db.collection("activity-data-ad").where({activityId:r}).get();case 2:if("collection.get:ok"!==(i=e.sent).errMsg){e.next=19;break}if(c=i.data&&i.data.filter((function(e){return e.userNickname&&e.userNickname&&e.picUrls&&e.icon&&e.sharePic&&e.jumpPic&&e.jumpLink}))||[],o=[],1!==t){e.next=17;break}u=0;case 8:if(!(u<c.length)){e.next=15;break}if(!c[u].isRecommend){e.next=12;break}return o.push(c[u]),e.abrupt("break",15);case 12:u++,e.next=8;break;case 15:e.next=18;break;case 17:0===t?o=c.filter((function(e){return e.rank&&""!==e.rank})):2===t&&(o=[].concat(c));case 18:return e.abrupt("return",a.getApprove(o,0));case 19:return e.abrupt("return",{error:"数据获取失败，请稍后重试"});case 20:case"end":return e.stop()}}),e,a)})))()},getAdvertCardsById:function(e){var t=i.$user.openId,a=n.default.db.collection("activity-data-ad").where({_id:e}).get(),c=n.default.db.collection("activity-data-ad-avatar").where({id:e}).count(),o=n.default.db.collection("activity-data-ad-avatar").where({_openid:t,id:e}).count();return Promise.all([a,c,o]).then((function(e){if(e&&e[0]&&e[1]&&e[2]&&"collection.get:ok"===e[0].errMsg&&"collection.count:ok"===e[1].errMsg&&"collection.count:ok"===e[2].errMsg)return{success:!0,data:r({},e[0].data[0],{approve:e[1].total,isApproved:e[2].total?1:0})}}))},setApprove:function(t){var a=this;return e(regeneratorRuntime.mark((function e(){var c,o,u,d;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c={},e.prev=1,o=i.$user.openId,u=t.id,e.next=6,n.default.db.collection("activity-data-ad-avatar").where({id:u,_openid:o}).get();case 6:if("collection.get:ok"!=(d=e.sent).errMsg||0===d.data.length){e.next=11;break}c={info:"您已点过赞～",success:!1},e.next=14;break;case 11:return e.next=13,n.default.db.collection("activity-data-ad-avatar").add({data:r({},t,{createTime:(new Date).getTime()})}).then((function(e){c=e._id?{success:!0}:{success:!1,error:"创建失败！"}}));case 13:return e.abrupt("return",c);case 14:e.next=19;break;case 16:return e.prev=16,e.t0=e.catch(1),e.abrupt("return",{success:!1,error:e.t0});case 19:return e.abrupt("return",c);case 20:case"end":return e.stop()}}),e,a,[[1,16]])})))()},getAvatartByAdvertId:function(e){return n.default.db.collection("activity-data-ad-avatar").where({id:e}).count()},getAvatar:function(e){var t=e.id,r=e.activityId,a=e.limit,i=e.offset;return n.default.db.collection("activity-data-ad-avatar").where({id:t,activityId:r}).skip(i).limit(a).orderBy("createTime","desc").get()}};exports.default=c}();
},{isPage:false,isComponent:false,currentFile:'pages/sevenday/scripts/getclouddata.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/sevenday/scripts/seven-day.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var n=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},t=e(require("../../../scripts/utils")),r=e(require("../../../constant/seven-day")),o=getApp(),a=r.default.DOMAIN,i=function(e){return a+e},u={shapeBoardList:function(e,n){return e},fetchBoardList:function(e){var a=this,u=e.type,c=e.activityType,s=e[u],f=s.timestamp,d=s.page,p=t.default.safeGet(o,"$user.token",""),l=function(e,n){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(e,n){return e===n};return Object.keys(e).find((function(r){return t(e[r],n)}))}(r.default.BOARD_TYPE,u),m=r.default.PAGE_SIZE[l],y={type:u,timestamp:f||(new Date).getTime(),limit:m,rand:r.default.RAND[l],offset:(d-1)*m,getMine:+!!p};return u!==r.default.BOARD_TYPE.THUMBS_UP&&u!==r.default.BOARD_TYPE.RECOMMEND||(y=n({},y,{getMine:0})),o.request().config("loading",!1).get(i("/uni/"+c+"/cardwall/board.json")).header({token:p,"content-type":"application/json"}).query(y).end().then((function(e){return e.body})).then((function(e){return e.data&&e.data.success?(e.data&&e.data.rankList.map((function(e){return a.filterSelfInfo(e)})),{paging:e.body.paging,data:e.body.data}):e})).catch((function(e){return e}))},approve:function(e,r,a){var u=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},c=t.default.safeGet(o,"$user.token","");return o.request().config("loading",!1).post(i("/uni/card/"+e+"/approve.json")).header({token:c,"content-type":"application/json"}).query(n({type:+!r,path:a},u)).end().then((function(e){return e.body})).then((function(e){return e})).catch((function(e){return e}))},fetchMyCards:function(){var e=this;return o.request().get(i("/qixi/card/mine.json")).header({Token:o.$user.token,"content-type":"application/json"}).end().then((function(n){if(n.body&&n.body.success){var t={},r=n.body&&n.body.data;return r&&(t=JSON.parse(JSON.stringify(r))).myCards.map((function(n){return(n=e.filterSelfInfo(n)).approve=n.approve>9999?"9999+":n.approve,n.topRank=-1==n.topRank?"999+":n.topRank,n})),t}})).catch((function(e){return e}))},filterSelfInfo:function(e){return e.userId==o.$user.userId&&(e.userNickname=o.$user.wxUserInfo.userInfo.nickName,e.userAvatarUrl=o.$user.wxUserInfo.userInfo.avatarUrl),e},getPublicParams:function(){return{utm_medium:o.isIphone?"ios":"android",utm_term:o.version||"",ci:o.$location&&o.$location.city&&o.$location.city.id||0,channel:o.channelId||"",openId:o.$user&&o.$user.openId||"",clientType:o.clientType||"",uuid:o.$uuidV2||""}},getBlessIcon:function(e){return[e.common&&e.common.praiseIConBeforeClick||"",e.common&&e.common.praiseIConAfterClick||"",e.common&&e.common.praiseIConClickActive||""]},getBase64:function(e){return new Promise((function(n,t){wx.getFileSystemManager().readFile({filePath:e,encoding:"base64",success:function(e){n(e)},fail:function(e){t(e)}})}))}};module.exports=u}();
},{isPage:false,isComponent:false,currentFile:'pages/sevenday/scripts/seven-day.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/sevenday/tpl/sevenDay/seven-day-tab-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../../scripts/axios"),s=require("../../../../scripts/tpl"),t=getApp();module.exports=s.extends({key:"sevenDayTab",data:{},bindEvent:function(){this.page.changeTab=this.changeTab.bind(this),this.page.createProfess=this.createProfess.bind(this)},changeTab:function(e){var s=this,n=e.currentTarget.dataset.tab;return"mine"!=n||t.$user.token?this.setTab(n):t.checkLogin({success:function(){s.setTab(n)}})},setTab:function(e){wx.redirectTo({url:"/pages/sevenday/"+e+"/index?id="+this.page.options.id})},createProfess:function(){var e=this,s=this.page.data.activeTab;return s&&"home"==s&&this.page.stats("b_movie_aheqr8oj_mc"),t.$user.token?this.chooseImage():t.checkLogin({success:function(){e.chooseImage()}})},chooseImage:function(){var s=this;t.request().get(e.sevenDayDomain+"/uni/"+this.page.options.id+"/card/mine.json").header({Token:t.$user.token,"content-type":"application/json"}).end().then((function(e){e.body,wx.chooseImage({count:1,success:function(e){console.log("res:",e);var n=e.tempFiles,i=[];n.forEach((function(e,t){e.size/1024/1024<10?i.push(e.path):s.page.toast("第"+t+"张照片超过了10M，已自动移除!")})),t.set("confessionReleaseObj",{}),t.set("confessionSelectedImgs",i),t.goto("/pages/sevenday/myprofession/index?id="+s.page.options.id)}})}))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/sevenday/tpl/sevenDay/seven-day-tab-bar.js'});$gwx30_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_0 || [];
function gz$gwx30_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'nullData']]])
Z([a,[[2,'?:'],[[7],[3,'showShareCard']],[1,'panel-container'],[1,'']],[3,' container']])
Z([3,'image-box'])
Z([[2,'!'],[[7],[3,'isAdvert']]])
Z([[7],[3,'isAdvert']])
Z([[2,'&&'],[[7],[3,'isAdvert']],[[7],[3,'audioUrl']]])
Z([[2,'&&'],[[7],[3,'isSelf']],[[7],[3,'divideApproveLimit']]])
Z([3,'dealProcessPanel'])
Z([3,'progress-container'])
Z([[2,'==='],[[7],[3,'processState']],[1,'2']])
Z([[7],[3,'isShowGuide']])
Z([3,'collectFormId'])
Z([[7],[3,'isSelf']])
Z([[6],[[7],[3,'approvePaging']],[3,'total']])
Z([[6],[[7],[3,'approvePaging']],[3,'hasMore']])
Z(z[3])
Z(z[11])
Z([3,'create-card-button-box'])
Z([[2,'=='],[[7],[3,'sendType']],[1,1]])
Z([3,'invate'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'activityData']],[[6],[[7],[3,'activityData']],[3,'friends']]],[[6],[[6],[[7],[3,'activityData']],[3,'friends']],[3,'friendsSwitch']]],[[7],[3,'isSelf']]],[[7],[3,'needCheckAuth']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'activityData']],[[6],[[7],[3,'activityData']],[3,'friends']]],[[6],[[6],[[7],[3,'activityData']],[3,'friends']],[3,'friendsSwitch']]],[[7],[3,'isSelf']]],[[2,'!'],[[7],[3,'needCheckAuth']]]])
Z(z[4])
Z([[9],[[9],[[9],[[9],[[9],[[8],'activeTab',[[7],[3,'activeTab']]],[[8],'activityData',[[7],[3,'activityData']]]],[[8],'showModal',[[7],[3,'showModal']]]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'priceValue',[[7],[3,'priceValue']]]],[[8],'id',[[7],[3,'id']]]])
Z([3,'money-modal'])
Z([[7],[3,'nullData']])
Z([[7],[3,'showShareCard']])
Z([3,'closeCardDialog'])
Z([3,'doNothing'])
Z([3,'share-card-modal'])
Z(z[28])
Z([3,'content'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'activityData']],[[6],[[7],[3,'activityData']],[3,'friends']]],[[6],[[6],[[7],[3,'activityData']],[3,'friends']],[3,'friendsSwitch']]])
Z([3,'share-button-friend share-button'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'activityData']],[[6],[[7],[3,'activityData']],[3,'friends']]],[[6],[[6],[[7],[3,'activityData']],[3,'friends']],[3,'friendsSwitch']]],[[2,'!'],[[7],[3,'needCheckAuth']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'activityData']],[[6],[[7],[3,'activityData']],[3,'friends']]],[[6],[[6],[[7],[3,'activityData']],[3,'friends']],[3,'friendsSwitch']]],[[7],[3,'needCheckAuth']]])
Z([[7],[3,'showProcessPanel']])
Z([[7],[3,'showDelButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_0=true;
var x=['./pages/sevenday/detail/index.wxml','../tpl/sevenDay/_moneyModal.wxml','../tpl/sevenDay/_expressCard.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_0_1()
var cF=e_[x[0]].i
var hG=e_[x[0]].j
_ai(cF,x[1],e_,x[0],1,1)
_ai(cF,x[2],e_,x[0],1,49)
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',1,e,s,gg)
var xQ=_n('view')
_rz(z,xQ,'class',2,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,3,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,4,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(xQ,cT)
if(_oz(z,5,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(xQ,hU)
if(_oz(z,6,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,9,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,10,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(hU,oV)
}
var lY=_mz(z,'form',['reportSubmit',-1,'bindsubmit',11],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,12,e,s,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
_(xQ,lY)
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(eN,xQ)
var bO=_v()
_(eN,bO)
if(_oz(z,13,e,s,gg)){bO.wxVkey=1
var t1=_v()
_(bO,t1)
if(_oz(z,14,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,15,e,s,gg)){oP.wxVkey=1
var e2=_mz(z,'form',['reportSubmit',-1,'bindsubmit',16],[],e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',17,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,18,e,s,gg)){o4.wxVkey=1
}
var x5=_n('view')
_rz(z,x5,'class',19,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,20,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,21,e,s,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(b3,x5)
o4.wxXCkey=1
_(e2,b3)
_(oP,e2)
}
bO.wxXCkey=1
oP.wxXCkey=1
_(oH,eN)
}
var cI=_v()
_(r,cI)
if(_oz(z,22,e,s,gg)){cI.wxVkey=1
}
var c8=_v()
_(r,c8)
var h9=_oz(z,24,e,s,gg)
var o0=_gd(x[0],h9,e_,d_)
if(o0){
var cAB=_1z(z,23,e,s,gg) || {}
var cur_globalf=gg.f
c8.wxXCkey=3
o0(cAB,cAB,c8,gg)
gg.f=cur_globalf
}
else _w(h9,x[0],1,8379)
var oJ=_v()
_(r,oJ)
if(_oz(z,25,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(r,lK)
if(_oz(z,26,e,s,gg)){lK.wxVkey=1
var oBB=_mz(z,'view',['bindtap',27,'catchtouchmovie',1,'class',2],[],e,s,gg)
var lCB=_mz(z,'view',['catchtap',30,'class',1],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,32,e,s,gg)){aDB.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',33,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,34,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,35,e,s,gg)){bGB.wxVkey=1
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(aDB,tEB)
}
aDB.wxXCkey=1
_(oBB,lCB)
_(lK,oBB)
}
var aL=_v()
_(r,aL)
if(_oz(z,36,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(r,tM)
if(_oz(z,37,e,s,gg)){tM.wxVkey=1
}
_ic(x[3],e_,x[0],e,s,r,gg);
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
cF.pop()
cF.pop()
hG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/detail/index.wxml'] = [$gwx30_XC_0, './pages/sevenday/detail/index.wxml'];else __wxAppCode__['pages/sevenday/detail/index.wxml'] = $gwx30_XC_0( './pages/sevenday/detail/index.wxml' );
	;__wxRoute = "pages/sevenday/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/sevenday/detail/index.js";define("pages/sevenday/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(n,i){try{var o=t[n](i),s=o.value}catch(e){return void a(e)}if(!o.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=e(require("../../../scripts/utils")),i=e(require("../../../constant/seven-day")),o=e(require("../scripts/seven-day")),s=e(require("../scripts/getclouddata")),c=e(require("../scripts/_canvas")),u=getApp(),d=i.default.DOMAIN_S,p=null,h=require("../../../scripts/wxacode-unlimit").getWxcode;u.MoviePage({val_cid:"c_movie_hd4nd99t",data:{templateStyle:null,deviceInfo:null,editImageHeight:900,playStatus:"play",showDelButton:!1,current:0,imgheights:[],imgRatios:[],activeTab:"detail",showProcessPanel:!1,animationLeftData:{},animationRightData:{},isShowGuide:!0},pageNumber:0,isRefresh:!1,progressRefresh:!1,approveLimit:12,approveLine:2,isSendApprove:!1,approveEnabled:!0,processCount:0,onLoad:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var r,n,i,o,c,u,d,h,l,f;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a.options=e,r=a.options,n=r.cardid,i=void 0===n?"":n,o=r.accessfrom,c=r.id,u=r.c,d=r.i,h=r.scene,l=r.isAdvert,console.log("卡片ID",i),s.default.getCloudData(a),a.loadFont(),p=wx.createInnerAudioContext(),f={cardid:i||u||void 0,isFromShare:"share"==o||!!h,id:c||d||void 0,isAdvert:l||!1,islastLine:a.approveLimit/a.approveLine},a.initData(f),p.onPlay((function(){a.setData({playStatus:"play"})})),p.onStop((function(){a.setData({playStatus:"ready"})})),p.onEnded((function(){a.setData({playStatus:"ready"})})),p.onError((function(){a.toast("播放失败！"),a.setData({playStatus:"ready"})}));case 12:case"end":return t.stop()}}),t,a)})))()},getWXcodeUrl:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var a,r,n,i,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.cardid,n=a.id,"/pages/sevenday/detail/index",i={cardid:r,id:n,prePage:"home",tabIndex:0},t.next=5,h({pageurl:"/pages/sevenday/detail/index",scene:i,width:88});case 5:return o=t.sent,t.abrupt("return",o);case 7:case"end":return t.stop()}}),t,e)})))()},prepareCanvas:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var a,n,i,o,s,d,p,h,l,f,m,v,g,y,x,w,D,A,S,P,b,I,L,k,R,C,T;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,n=a.picUrls,i=a.current,o=a.imgRatios,s=a.activityData,d=a.userAvatarUrl,p=a.content,h=a.userNickname,l=s.friends,f=l.friendsBg,m=l.picFrameColor,v=l.picTextColor,g=l.picDesTextColor,y=l.sharePicDown,x=l.sharePicMiddleColor,w=l.sharePicUp,D=l.nickColor,A=l.friendText,P=375*(S=2),I=(b=218)/o[i],L=(496+I)*S,e.setData({canvasHeight:L,canvasWidth:P}),k=A&&A.replace(/；/gi,";").split(";"),R=[],p&&p.length?(R.push(p.slice(0,17)),p.length<17&&(k.length?R.push(k[0]):R.push("快帮我的照片进前10名,赢取包年礼券~")),p.length>17&&R.push(p.slice(17,34)),p.length>34&&(R[1]+="...")):k.length?R.push(k[0],k[1]):(R.push("快帮我的照片进前10名,赢取包年礼券~"),R.push("为我助力还有好礼相送~")),t.next=13,e.getWXcodeUrl();case 13:return e.shareReviewCodeAddress=t.sent,C={canvasId:"sharemoment",useBgImage:!0,width:P,height:L,timeout:2e4,preview:!0,fileType:"jpg",imgArr:[{drawType:"image",url:w||"",x:28*S,y:53*S,height:162*S,width:320*S,zIndex:10},{drawType:"image",url:y&&"object"===(void 0===y?"undefined":r(y))&&y.length?y[0]:y||"",x:28*S,y:(215+I+34)*S,height:162*S,width:320*S,zIndex:10},{drawType:"image",url:d,avatar:!0,color:D?D.hex:"#fff",radius:37*S,x:187.5*S,y:100*S,height:74*S,width:74*S,zIndex:30},{drawType:"image",url:e.shareReviewCodeAddress,avatar:!0,color:"#fff",radius:40*S,x:187.5*S,y:(289+I+30+3.5)*S,height:40*S,width:40*S,zIndex:30},{drawType:"image",url:n[i]+"@750w",x:78*S,y:216*S,height:I*S,width:b*S,zIndex:30},{drawType:"image",url:f||"",x:0,y:0,height:L,width:P,zIndex:0}],rectArr:[{drawType:"rect",x:28*S,y:213*S,width:320*S,height:(I+34+5)*S,color:x?x.hex:"#fff",bgColor:x?x.hex:"#fff",zIndex:5},{drawType:"rect",x:77*S,y:215*S,width:220*S,height:(I+34)*S,color:m?m.hex:"#fff",bgColor:g?g.hex:"#fff",zIndex:20}],textArr:[{drawType:"text",text:h,color:D?D.hex:"#000",x:187.5*S,y:144*S,zIndex:33,fontSize:14*S,textAlign:"center"},{drawType:"text",text:R[0]||"...",color:v?v.hex:"#000",x:187.5*S,y:(215+I+4)*S,zIndex:33,fontSize:10*S,textAlign:"center"},{drawType:"text",text:R[1]||"...",color:v?v.hex:"#000",x:187.5*S,y:(226+I+4)*S,zIndex:33,fontSize:10*S,textAlign:"center"}]},T=new c.default(e,C),t.abrupt("return",new Promise((function(e,t){var a=u.getPropSafely("$systemInfo.brand",u,"").toLowerCase().indexOf("oppo")>=0;setTimeout((function(){T.draw().then((function(t){e(t)})).catch((function(e){t(e)}))}),a?600:150)})));case 17:case"end":return t.stop()}}),t,e)})))()},generateCanvas:function(){return this.imgLoadDone&&this.data.activityData&&this.data.activityData.friends?this.prepareCanvas().then((function(e){return e})):void this.toast("数据尚未加载完毕，请稍后再试")},onPullDownRefresh:function(){this.isRefresh=!0,this.progressRefresh=!0,this.initData()},changeAudioState:function(){var e=this.data,t=e.playStatus,a=e.id;this.stats("b_movie_c7zyhj15_mc",{id:a}),"play"===t?p.stop():(p.src=this.data.audioUrl,p.autoplay=!0,p.obeyMuteSwitch=!1,p.play())},initData:function(e){var t=this,r=a({},e||this.data);r.isAdvert||r.isFromShare&&/^ad/.exec(r.cardid)?s.default.getAdvertCardsById(r.cardid).then((function(i){var o=i.success&&i.data;if(o){var s=n.default.formatDate(new Date(1*o.created),"yyyy-MM-dd hh:mm:ss");o.id=r.id,e&&(o=a({},o,e)),t.setData(a({},o,{createTimeStr:s,sendType:r.isFromShare?0:1,audioPaused:!0,isAdvert:!0}),(function(){t.getApproveData()})),o.audioUrl&&(p.src=o.audioUrl,p.autoplay=!0,p.obeyMuteSwitch=!1)}else t.setData({nullData:!0})})):u.request().get(d+"/media/activity/uni/card/"+r.cardid+".json").header({Token:u.$user.token,"content-type":"application/json"}).query({path:r.isFromShare?1:0}).end().then((function(e){return e.body})).then((function(i){var o=i.data;if(o&&0!==Object.keys(o).length){var s=o.userId===u.$user.userId,c=n.default.formatDate(new Date(o.created),"yyyy-MM-dd hh:mm:ss");s&&(o.userNickname=u.$user.wxUserInfo.userInfo.nickName,o.userAvatarUrl=u.$user.wxUserInfo.userInfo.avatarUrl),o.id=r.id;var d=t.options.showToast;d&&!t.hasShowToast&&(t.hasShowToast=!0,t.toast("照片已发布成功!"),o=a({},o,{showShareCard:d})),e&&(o=a({},o,e));var h=o,l=h.approve,f=h.divideApproveLimit,m=f&&(0===l?"0":l<f?"1":"2")||"";t.setData(a({},o,{isSelf:s,createTimeStr:c,audioPaused:!0,audioUrl:o.audioUrl,processState:m}),(function(){setTimeout((function(){t.processCountInterval()}),1e3),t.getApproveData()})),o.audioUrl&&(p.src=o.audioUrl,p.autoplay=!0,p.obeyMuteSwitch=!1)}else t.setData({nullData:!0})})).catch((function(e){t.setData({nullData:!0})}))},testloadimage:function(){},tickit:function(){if(this.data.jumpLink){var e,t=this.data.jumpLink,a=t.split("//");e=1!==a.length?a[a.length-1]:t,wx.navigateTo({url:e})}},handleAdvertApprove:function(e){var t=[];return e.forEach((function(e){var a={avatarUrl:e.approveUserAvatar};t.push(a)})),t},getApproveData:function(){var e=this;return t(regeneratorRuntime.mark((function a(){var r,n,i,o,c,p,h,l;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.data,n=r.cardid,i=r.id,o=parseInt(e.approveLimit/e.approveLine),c=e.approveLimit,p=e.approveLimit*e.pageNumber,h=e,e.isRefresh&&(e.questAvatarNum=e.pageNumber,e.isRefresh=!1,e.pageNumber=0,e.setData({approveList:[]}),p=0),e.data.isAdvert||e.data.isFromShare&&/^ad/.exec(e.data.cardid)?(l={id:n,activityId:i,limit:c,offset:p},s.default.getAvatar(l).then((function(t){if("collection.get:ok"==t.errMsg){if(0!==t.data.length){for(var a=e.handleAdvertApprove(t.data),r=e.data.approveList||[],n=0;n<a.length;n+=o)r.push(a.slice(n,n+o));var i=e.data.approve||0,s=!1;i>p+a.length&&(s=!0),e.approveLimit=12,e.questAvatarNum&&e.questAvatarNum>0&&(e.questAvatarNum=e.questAvatarNum-1),e.pageNumber=e.pageNumber+1,e.setData({approvePaging:{total:i,hasMore:s},approveList:r},(function(){e.questAvatarNum&&e.questAvatarNum>0&&e.getApproveData()}))}}else{var c=t.error;e.toast(c||"请求头像失败，请稍后重试")}})).catch((function(e){h.handleError(e)}))):u.request().get(d+"/media/activity/uni/card/approve/"+e.data.cardid+".json").header({Token:u.$user.token,"content-type":"application/json"}).query({offset:p,cardId:e.data.cardid,limit:c}).end().then((function(e){return e.body})).then(function(){var a=t(regeneratorRuntime.mark((function t(a){var r,n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.approveList||[],0!==a.paging.total)for(n=0;n<a.data.approverList.length;n+=o)r.push(a.data.approverList.slice(n,n+o));e.approveLimit=12,e.questAvatarNum&&e.questAvatarNum>0&&(e.questAvatarNum=e.questAvatarNum-1),e.pageNumber=e.pageNumber+1,e.setData({approvePaging:a.paging,approveList:r},(function(){e.questAvatarNum&&e.questAvatarNum>0&&e.getApproveData()}));case 6:case"end":return t.stop()}}),t,e)})));return function(e){return a.apply(this,arguments)}}()).catch((function(e){h.handleError(e)}));case 7:case"end":return a.stop()}}),a,e)})))()},updateBlessIcon:function(e){var t="active"==e;this.setData({isSuccess:t})},advertPostLove:function(){var e,a=this,r=(!u.$user||u.$user.token,this.data.id);u.checkLogin({success:(e=t(regeneratorRuntime.mark((function e(){var t,n,i,o,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((t=a.data.isApproved)&&a.toast("送出去的赞，不能收回哦~"),t){e.next=15;break}if(a.isSendApprove){e.next=14;break}if(!a.data.isAdvert){e.next=12;break}return a.isSendApprove=!0,setTimeout((function(){a.isSendApprove=!1}),1e3),n={id:a.data._id,activityId:a.data.id,approveUserAvatar:u.$user.wxUserInfo.userInfo.avatarUrl},e.next=10,s.default.setApprove(n);case 10:(i=e.sent).success?(a.updateBlessIcon("active"),setTimeout((function(){a.updateBlessIcon()}),2500),o=a.data.approve+1,a.stats("b_movie_d9diav5n_mc",{id:r}),a.setData({isApproved:t?0:1,approve:o,first:!1},(function(){a.isRefresh=!0,a.getApproveData()}))):(c=i.info,a.isSendApprove=!1,a.toast(c||"请求失败，请稍后重试"));case 12:e.next=15;break;case 14:a.toast("操作过于频繁，请稍后再试");case 15:case"end":return e.stop()}}),e,a)}))),function(){return e.apply(this,arguments)})})},postLove:function(){var e=this,t=!u.$user||!u.$user.token,r=this.data.id;u.checkLogin({success:function(){var n=e.data.isApproved;n&&e.toast("送出去的赞，不能收回哦~"),e.approveEnabled&&!n&&u.request().post(d+"/media/activity/uni/card/"+e.data.cardid+"/approve.json").query(a({type:0,path:e.data.isFromShare?1:0},o.default.getPublicParams())).header({Token:u.$user.token,"content-type":"application/json"}).end().then((function(e){return e.body})).then((function(t){if(t.success&&t.data){var a=t.data,i=a.firstCoupon,o=a.value,s=a.title,c=a.reminder;c&&e.toast(c),e.updateBlessIcon("active"),setTimeout((function(){e.updateBlessIcon()}),2500);var u=e.data.isFromShare&&!e.data.isSelf?3:1,d=e.data.approve+1*u;e.stats("b_movie_d9diav5n_mc",{id:r}),e.setData({isApproved:n?0:1,approve:d,first:!1},(function(){o&&(e.firstCoupon=i,e.setData({showModal:!0,priceLabel:s,priceValue:o/100}),e.approveEnabled=!0),e.isRefresh=!0,e.getApproveData()}))}else{e.approveEnabled=!0;var p=t.errRes&&t.errRes.message;e.toast(p||"请求失败，请稍后重试")}})).catch((function(a){e.approveEnabled=!0,e.toast(a.message||"请求失败，请稍后重试"),t&&e.initData()}))}})},closeDelButton:function(){this.setData({showDelButton:!1})},deleteCardWrapper:function(){this.setData({showDelButton:!0})},deleteCard:function(){var e=this;this.setData({showDelButton:!1},(function(){u.request().delete(d+"/media/activity/uni/card/"+e.data.cardid+".json").header({Token:u.$user.token,"content-type":"application/json"}).end().then((function(e){return e.body})).then((function(t){if(t.success){var a=e.options,r=a.prePage,n=(a.tabIndex,a.accessfrom),i=a.scene;e.toast("删除成功"),r&&"home"==r&&u.store.set("isFresh",!0),setTimeout((function(){i?wx.reLaunch({url:"/pages/movie/index?redirect="+encodeURIComponent("/pages/sevenday/home/index?id="+e.data.id+"&tabIndex=0")}):n?wx.redirectTo({url:"/pages/sevenday/home/index?id="+e.data.id+"&tabIndex=0"}):wx.navigateBack()}),1e3)}else{var o=t.error&&t.error.message;e.toast(o||"请求失败，请稍后重试")}})).catch((function(t){e.toast(t.message||"请求失败，请稍后重试")}))}))},onShareAppMessage:function(){var e=this.data.activityData.blessCard||{},t=e.myShareText,a=void 0===t?"":t,r=e.otherShareText,i=void 0===r?"":r,o=e.myShare,s=void 0===o?"":o,c=this.data,d=c.userNickname,p="pages/sevenday/detail/index?cardid="+c.cardid+"&id="+c.id;return{title:(this.data.userId===u.$user.userId?d+a:i)||"我发现了一个温馨的团圆照，快来祝福吧",imageUrl:s||this.data.picUrls[0],path:n.default.forwardShareURL(p)}},onUnload:function(){p&&(p.destroy(),p=null)},onHide:function(){"ready"===this.data.playStatus&&this.setData({playStatus:"ready"},(function(){p.stop()}))},onBannerChange:function(e){this.setData({current:e.detail.current})},imageLoad:function(e){var t=this,a=e.detail.width/e.detail.height,r=750/a,n=this.data,i=n.imgheights,o=n.imgRatios;i[e.target.dataset.id]=r,o[e.target.dataset.id]=a,this.setData({imgheights:i,imgRatios:o},(function(){t.imgLoadDone=!0}))},loadFont:function(){var e=u.systemInfoSync().SDKVersion||"1.9.9";n.default.compareVersion(e,"2.1.0")>=0&&wx.loadFontFace({family:"dincondensed",source:'url("https://s3plus.sankuai.com/v1/mss_0f5aa40c292e469aafe7e9de7972ca96/wxappstatic01/dincondensed.ttf")'})},dealCloudData:function(e){var t,r=this,n=u.getPropSafely("data.data.custom",e,{}),i=o.default.getBlessIcon(n);u.getPropSafely("common.title",n,""),i=[].concat(function(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}(i),[u.getPropSafely("blessCard.praiseIConShareActive",n,""),u.getPropSafely("blessCard.praiseIConFirstLogin",n,"")]);var s,c=u.getPropSafely("friends.friendsSwitch",n,!1);s={inviteBtnMasterUrl:u.getPropSafely("blessCard.inviteBtnMasterCard",n,""),width:c?"190rpx":"410rpx"};var d={panelTips:u.getPropSafely("myReunion.panelTips",n,"快去分享给好友吧，赢取包月礼券"),shareTips:u.getPropSafely("myReunion.shareTips",n,"好友点赞，赞数+3～"),sharePanelBtn:u.getPropSafely("myReunion.sharePanelBtn",n,""),sharePanelFriendsBtn:u.getPropSafely("myReunion.sharePanelFriendsBtn",n,""),sharePaneloucher:u.getPropSafely("myReunion.sharePaneloucher",n,""),shareBtnNoFriPer:u.getPropSafely("myReunion.shareBtnNoFriPer",n,"")};wx.setNavigationBarTitle({title:n.common&&n.common.title||""}),t={activityData:n,blessIcon:i,inviteBtnMaster:s,sharePanel:d};var p=u.getPropSafely("progressBar.fullVouchers",n,""),h=u.getPropSafely("progressBar.fullProBarPic",n,"");p||h?Promise.all([u.downloadFile(p),u.downloadFile(h)]).then((function(e){r.setData(a({},t,{processPreLoadImage:{fullVouchers:e[0],fullProBarPic:e[1]}}))})).catch((function(e){r.setData(a({},t,{processPreLoadImage:{fullProBarPic:"/images/progress-bg-pic.png"}}))})):this.setData(a({},t))},goToIndex:function(){var e=this.options,t=e.scene,a=e.accessfrom,r=e.prePage;e.tabIndex,r&&"home"==r&&u.store.set("isFresh",!0),t?wx.reLaunch({url:"/pages/movie/index?redirect="+encodeURIComponent("/pages/sevenday/home/index?id="+this.data.id+"&tabIndex=0")}):a?wx.redirectTo({url:"/pages/sevenday/home/index?id="+this.data.id+"&tabIndex=0"}):wx.navigateBack()},saveImg:function(e){var t=this,a=this;wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.saveImageToPhotosAlbum({filePath:e,success:function(e){t.momentLock=!1,wx.hideLoading(),t.toast("你的分享图已保存到本地相册，快去发给朋友们吧~",2500,null,!0)},fail:function(e){t.momentLock=!1,wx.hideLoading(),a.handleError(e)}})},fail:function(){t.momentLock=!1,wx.hideLoading(),wx.openSetting({success:function(e){}})}})},momentLock:!1,generateMomentImg:function(){var e=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.momentLock){t.next=2;break}return t.abrupt("return");case 2:wx.showLoading({title:"分享图生成中",mask:!0}),e.momentLock=!0,e.generateCanvas().then((function(t){e.saveImg(t)})).catch((function(t){wx.hideLoading(),e.momentLock=!1,e.toast("网络异常，请稍后重试")}));case 5:case"end":return t.stop()}}),t,e)})))()},shareMoment:function(){var e=this;this.stats("b_movie_9bgd218y_mc",{id:this.data.id}),wx.getSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?e.generateMomentImg():wx.authorize({scope:"scope.writePhotosAlbum",success:function(){e.setData({needCheckAuth:!1},(function(){e.generateMomentImg()}))},fail:function(){e.setData({needCheckAuth:!0})}})}})},openSettingCallback:function(){var e=this;wx.getSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?e.setData({needCheckAuth:!1}):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){e.setData({needCheckAuth:!1})},fail:function(){e.toast("需手动打开保存到相册授权才可生成朋友圈分享图～"),e.setData({needCheckAuth:!0})}})}})},closeDialog:function(){var e=this;this.setData({showModal:!1},(function(){e.firstCoupon&&!e.data.isFromShare&&e.toast(e.data.activityData.common&&e.data.activityData.common.pageCouponLimitContent)}))},collectFormId:function(e){u.collectFormId(e.detail.formId)},closeCardDialog:function(){this.setData({showShareCard:!1})},processCountInterval:function(){var e=this.data,t=e.approve,r=e.divideApproveLimit,n=e.processState;if(r){var i=(t=t>r?r:t)/r*360;if(this.processDegree=0,this.progressRefresh&&(this.progess=a({},this.progess,{animationLeft:wx.createAnimation({duration:0}),animationRight:wx.createAnimation({duration:0})}),this.setData({animationLeftData:this.setProgressAnimation(0,"animationLeft"),animationRightData:this.setProgressAnimation(0,"animationRight"),isShowGuide:!0,leftColor:"#D0D0D0"}),this.progressRefresh=!1),"0"===n)this.setData({progressLeftDeg:0,progressRightDeg:0});else if(i<=180)this.progess={animationLeft:wx.createAnimation({duration:500,transformOrigin:"0 50% 0"})},this.setData({animationLeftData:this.setProgressAnimation(i,"animationLeft")});else{var o=r/2;this.progess={animationLeft:wx.createAnimation({duration:500,transformOrigin:"0 50% 0",timingFunction:"linear"}),animationRight:wx.createAnimation({duration:500*(t-o)/o,transformOrigin:"100% 50% 0",delay:500,timingFunction:"linear"})},this.setData({animationLeftData:this.setProgressAnimation(180,"animationLeft"),animationRightData:this.setProgressAnimation(i-180,"animationRight")})}}},setProgressAnimation:function(e,t){return this.progess[t]?(this.progess[t].rotate(e).step(),this.progess[t].export()):""},dealProcessPanel:function(){this.setData({showProcessPanel:!0})},closeProcessPanel:function(){this.setData({showProcessPanel:!1,isShowGuide:!1})},move:function(){}})}();
},{isPage:true,isComponent:true,currentFile:'pages/sevenday/detail/index.js'});require("pages/sevenday/detail/index.js");$gwx30_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_1 || [];
function gz$gwx30_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'nullData']]])
Z([3,'sd'])
Z([[7],[3,'message']])
Z([3,'swipeChange'])
Z([3,'sd-list-swiper'])
Z([[7],[3,'tabIndex']])
Z([a,[3,'background-color: '],[[6],[[6],[[6],[[7],[3,'activityData']],[3,'common']],[3,'photoBgColor']],[3,'hex']]])
Z([3,'listScroll'])
Z([3,'listScrollBottom'])
Z([3,'sd-scroll'])
Z([1,true])
Z([3,'10'])
Z([3,'sd-scroll-wrapper'])
Z([[2,'>='],[[6],[[6],[[7],[3,'sdList']],[1,'2']],[3,'length']],[1,3]])
Z([3,'item'])
Z([[6],[[7],[3,'sdList']],[1,'2']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'tabIndex',[[7],[3,'tabIndex']]]],[[8],'activityData',[[7],[3,'activityData']]]],[[8],'blessIcon',[[7],[3,'blessIcon']]]],[[8],'activeTab',[[7],[3,'activeTab']]]],[[8],'id',[[7],[3,'id']]]],[[8],'horizontal',[1,true]]],[[8],'isAdmin',[[7],[3,'isAdmin']]]],[[8],'index',[[7],[3,'index']]]],[[8],'objindex',[1,'2']]])
Z([3,'express-card'])
Z([[6],[[6],[[7],[3,'sdList']],[1,'1']],[3,'length']])
Z(z[14])
Z([[6],[[7],[3,'sdList']],[1,'1']])
Z(z[16])
Z([3,'sd-item'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'sendType']],[1,1]],[[6],[[7],[3,'item']],[3,'isAdvert']]])
Z([[2,'=='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'tabIndex',[[7],[3,'tabIndex']]]],[[8],'activityData',[[7],[3,'activityData']]]],[[8],'blessIcon',[[7],[3,'blessIcon']]]],[[8],'activeTab',[[7],[3,'activeTab']]]],[[8],'id',[[7],[3,'id']]]],[[8],'isAdmin',[[7],[3,'isAdmin']]]],[[8],'index',[[7],[3,'index']]]],[[8],'objindex',[1,'1']]])
Z(z[18])
Z(z[14])
Z(z[21])
Z(z[16])
Z(z[23])
Z(z[24])
Z([[2,'=='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,1]])
Z(z[26])
Z(z[18])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[2,'?:'],[[7],[3,'showRuleModal']],[1,false],[1,true]])
Z(z[11])
Z(z[12])
Z(z[14])
Z([[6],[[7],[3,'sdList']],[1,'0']])
Z(z[16])
Z(z[25])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'tabIndex',[[7],[3,'tabIndex']]]],[[8],'activityData',[[7],[3,'activityData']]]],[[8],'blessIcon',[[7],[3,'blessIcon']]]],[[8],'rankFlag',[[7],[3,'rankFlag']]]],[[8],'activeTab',[[7],[3,'activeTab']]]],[[8],'id',[[7],[3,'id']]]],[[8],'rankNum',[[7],[3,'rankNum']]]],[[8],'isAdmin',[[7],[3,'isAdmin']]]],[[8],'rankList',[1,true]]])
Z(z[18])
Z(z[14])
Z(z[43])
Z(z[16])
Z(z[33])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'tabIndex',[[7],[3,'tabIndex']]]],[[8],'activityData',[[7],[3,'activityData']]]],[[8],'blessIcon',[[7],[3,'blessIcon']]]],[[8],'rankFlag',[[7],[3,'rankFlag']]]],[[8],'activeTab',[[7],[3,'activeTab']]]],[[8],'id',[[7],[3,'id']]]],[[8],'rankNum',[[7],[3,'rankNum']]]],[[8],'isAdmin',[[7],[3,'isAdmin']]]],[[8],'rankList',[1,true]]])
Z(z[18])
Z([[7],[3,'showTipImage']])
Z([[7],[3,'nullData']])
Z([[9],[[8],'activityData',[[7],[3,'activityData']]],[[8],'showRuleModal',[[7],[3,'showRuleModal']]]])
Z([3,'rule-modal'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'activityData',[[7],[3,'activityData']]],[[8],'showModal',[[7],[3,'showModal']]]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'priceValue',[[7],[3,'priceValue']]]],[[8],'id',[[7],[3,'id']]]],[[8],'cardid',[[7],[3,'cardid']]]],[[8],'activeTab',[[7],[3,'activeTab']]]])
Z([3,'money-modal'])
Z([3,'collectFormId'])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'tabIndex']],[1,0]],[[2,'!'],[[7],[3,'nullData']]]],[[12],[[6],[[7],[3,'getProp']],[3,'getPropSafely']],[[5],[[5],[[5],[1,'indexList.surprise']],[[7],[3,'activityData']]],[1,'']]]])
Z(z[0])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'sevenDayTab']]],[[8],'activeTab',[[7],[3,'activeTab']]]],[[8],'activityData',[[7],[3,'activityData']]]],[[8],'id',[[7],[3,'id']]]],[[8],'isFirstEnter',[[7],[3,'isFirstEnter']]]],[[8],'showTipImage',[[7],[3,'showTipImage']]]],[[8],'hasTipImage',[[7],[3,'hasTipImage']]]])
Z([3,'seven-day-tab-bar'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_1=true;
var x=['./pages/sevenday/home/index.wxml','../tpl/sevenDay/seven-day-tab-bar.wxml','../tpl/sevenDay/_expressCard.wxml','../tpl/sevenDay/_ruleModal.wxml','../tpl/sevenDay/_moneyModal.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_1_1()
var xIB=e_[x[0]].i
var oJB=e_[x[0]].j
_ai(xIB,x[1],e_,x[0],1,1)
_ai(xIB,x[2],e_,x[0],1,55)
_ai(xIB,x[3],e_,x[0],1,104)
_ai(xIB,x[4],e_,x[0],1,151)
var fKB=_v()
_(r,fKB)
if(_oz(z,0,e,s,gg)){fKB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',1,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,2,e,s,gg)){oPB.wxVkey=1
}
var lQB=_mz(z,'swiper',['bindchange',3,'class',1,'current',2,'style',3],[],e,s,gg)
var aRB=_mz(z,'scroll-view',['bindscroll',7,'bindscrolltolower',1,'class',2,'scrollY',3,'upperThreshold',4],[],e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'class',12,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,13,e,s,gg)){eTB.wxVkey=1
var oVB=_v()
_(eTB,oVB)
var xWB=function(fYB,oXB,cZB,gg){
var o2B=_v()
_(cZB,o2B)
var c3B=_oz(z,18,fYB,oXB,gg)
var o4B=_gd(x[0],c3B,e_,d_)
if(o4B){
var l5B=_1z(z,17,fYB,oXB,gg) || {}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[0],1,3638)
return cZB
}
oVB.wxXCkey=2
_2z(z,15,xWB,e,s,gg,oVB,'item','index','index')
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,19,e,s,gg)){bUB.wxVkey=1
}
var a6B=_v()
_(tSB,a6B)
var t7B=function(b9B,e8B,o0B,gg){
var oBC=_v()
_(o0B,oBC)
if(_oz(z,24,b9B,e8B,gg)){oBC.wxVkey=1
var fCC=_v()
_(oBC,fCC)
if(_oz(z,25,b9B,e8B,gg)){fCC.wxVkey=1
var cDC=_v()
_(fCC,cDC)
var hEC=_oz(z,27,b9B,e8B,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,26,b9B,e8B,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],1,4171)
}
fCC.wxXCkey=1
}
oBC.wxXCkey=1
return o0B
}
a6B.wxXCkey=2
_2z(z,21,t7B,e,s,gg,a6B,'item','index','index')
var oHC=_v()
_(tSB,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_v()
_(eLC,oNC)
if(_oz(z,32,tKC,aJC,gg)){oNC.wxVkey=1
var xOC=_v()
_(oNC,xOC)
if(_oz(z,33,tKC,aJC,gg)){xOC.wxVkey=1
var oPC=_v()
_(xOC,oPC)
var fQC=_oz(z,35,tKC,aJC,gg)
var cRC=_gd(x[0],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,34,tKC,aJC,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[0],1,4488)
}
xOC.wxXCkey=1
}
oNC.wxXCkey=1
return eLC
}
oHC.wxXCkey=2
_2z(z,29,lIC,e,s,gg,oHC,'item','index','index')
eTB.wxXCkey=1
bUB.wxXCkey=1
_(aRB,tSB)
_(lQB,aRB)
var oTC=_mz(z,'scroll-view',['bindscroll',36,'bindscrolltolower',1,'class',2,'scrollY',3,'upperThreshold',4],[],e,s,gg)
var cUC=_n('view')
_rz(z,cUC,'class',41,e,s,gg)
var oVC=_v()
_(cUC,oVC)
var lWC=function(tYC,aXC,eZC,gg){
var o2C=_v()
_(eZC,o2C)
if(_oz(z,45,tYC,aXC,gg)){o2C.wxVkey=1
var x3C=_v()
_(o2C,x3C)
var o4C=_oz(z,47,tYC,aXC,gg)
var f5C=_gd(x[0],o4C,e_,d_)
if(f5C){
var c6C=_1z(z,46,tYC,aXC,gg) || {}
var cur_globalf=gg.f
x3C.wxXCkey=3
f5C(c6C,c6C,x3C,gg)
gg.f=cur_globalf
}
else _w(o4C,x[0],1,4994)
}
o2C.wxXCkey=1
return eZC
}
oVC.wxXCkey=2
_2z(z,43,lWC,e,s,gg,oVC,'item','index','index')
var h7C=_v()
_(cUC,h7C)
var o8C=function(o0C,c9C,lAD,gg){
var tCD=_v()
_(lAD,tCD)
if(_oz(z,51,o0C,c9C,gg)){tCD.wxVkey=1
var eDD=_v()
_(tCD,eDD)
var bED=_oz(z,53,o0C,c9C,gg)
var oFD=_gd(x[0],bED,e_,d_)
if(oFD){
var xGD=_1z(z,52,o0C,c9C,gg) || {}
var cur_globalf=gg.f
eDD.wxXCkey=3
oFD(xGD,xGD,eDD,gg)
gg.f=cur_globalf
}
else _w(bED,x[0],1,5278)
}
tCD.wxXCkey=1
return lAD
}
h7C.wxXCkey=2
_2z(z,49,o8C,e,s,gg,h7C,'item','index','index')
_(oTC,cUC)
_(lQB,oTC)
_(cOB,lQB)
oPB.wxXCkey=1
_(fKB,cOB)
}
var cLB=_v()
_(r,cLB)
if(_oz(z,54,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(r,hMB)
if(_oz(z,55,e,s,gg)){hMB.wxVkey=1
}
var oHD=_v()
_(r,oHD)
var fID=_oz(z,57,e,s,gg)
var cJD=_gd(x[0],fID,e_,d_)
if(cJD){
var hKD=_1z(z,56,e,s,gg) || {}
var cur_globalf=gg.f
oHD.wxXCkey=3
cJD(hKD,hKD,oHD,gg)
gg.f=cur_globalf
}
else _w(fID,x[0],1,6234)
var oLD=_v()
_(r,oLD)
var cMD=_oz(z,59,e,s,gg)
var oND=_gd(x[0],cMD,e_,d_)
if(oND){
var lOD=_1z(z,58,e,s,gg) || {}
var cur_globalf=gg.f
oLD.wxXCkey=3
oND(lOD,lOD,oLD,gg)
gg.f=cur_globalf
}
else _w(cMD,x[0],1,6302)
var aPD=_mz(z,'form',['reportSubmit',-1,'bindsubmit',60],[],e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,61,e,s,gg)){tQD.wxVkey=1
}
tQD.wxXCkey=1
_(r,aPD)
var oNB=_v()
_(r,oNB)
if(_oz(z,62,e,s,gg)){oNB.wxVkey=1
var eRD=_v()
_(oNB,eRD)
var bSD=_oz(z,64,e,s,gg)
var oTD=_gd(x[0],bSD,e_,d_)
if(oTD){
var xUD=_1z(z,63,e,s,gg) || {}
var cur_globalf=gg.f
eRD.wxXCkey=3
oTD(xUD,xUD,eRD,gg)
gg.f=cur_globalf
}
else _w(bSD,x[0],1,6767)
}
_ic(x[5],e_,x[0],e,s,r,gg);
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
xIB.pop()
xIB.pop()
xIB.pop()
xIB.pop()
oJB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/home/index.wxml'] = [$gwx30_XC_1, './pages/sevenday/home/index.wxml'];else __wxAppCode__['pages/sevenday/home/index.wxml'] = $gwx30_XC_1( './pages/sevenday/home/index.wxml' );
	;__wxRoute = "pages/sevenday/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/sevenday/home/index.js";define("pages/sevenday/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}var a=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},i=t(require("../../../scripts/utils")),s=t(require("../scripts/seven-day")),n=t(require("../../../constant/seven-day")),r=t(require("../scripts/getclouddata")),o=require("../tpl/sevenDay/seven-day-tab-bar.js"),d=getApp();d.MoviePage({val_cid:"c_movie_lf31tkk6",data:{activeTab:"home",sdList:{0:[],1:[],2:[]},tabIndex:0,playStatus:"ready",time:"",showModal:!1,userInfo:{},showRuleModal:!1,rankFlag:!0,isFirstEnter:!1,hasTipImage:!0,server:{}},firstInsertNew:!0,firstInsertBeauty:!0,approveEnabled:!0,isSendApprove:!1,sdListId:{},onShow:function(){d.store.get("isFresh")&&(d.store.remove("isFresh"),this.onPullDownRefresh());var t="isFirstEnter-"+this.data.id;d.store.get(t)?this.data.isFirstEnter&&this.setData({isFirstEnter:!1}):(d.store.set(t,1),this.setData({isFirstEnter:!0})),this.fetchMsgData()},onLoad:function(t){var e=this;this.options=t;var a=this.options,s=a.tabIndex,c=a.showToast,u=a.id,l=this;this.isUserAdmin(u),this.setData({id:u,tabIndex:s||0},(function(){r.default.getCloudData(e).then((function(){var t=e.data.activityData,a=d.getPropSafely("indexList.firstLoginGuide",t,"")&&e.data.hasTipImage&&!d.get("sevenday_hasGotohome_today");a&&e.setData({showTipImage:a},(function(){a&&d.set("sevenday_hasGotohome_today",!0,{expires:i.default.getTodayLastSecond()})}))})).catch((function(t){l.handleError(t)}))})),this.loadFont(),this.preScrollTop=0,this.scrollStatus="default",this.sevenDayTab=new o({page:this}),this.paging={type:n.default.BOARD_TYPE.NEW,0:{page:1,timestamp:0,hasMore:!0},1:{getMine:0,page:1,timestamp:0,hasMore:!0},2:{getMine:0,page:1,timestamp:0}},this.scrollParam={scroll:0},this.refreshData(),c&&this.toast("照片已发布~")},onHide:function(){this.clearMessageInterval()},onUnload:function(){this.clearMessageInterval()},showRule:function(){this.setData({showRuleModal:!0})},gotoDetail:function(t){var e=t.currentTarget.dataset,a=this.data.id;/^ad/.exec(e.id)?wx.navigateTo({url:"/pages/sevenday/detail/index?cardid="+e.id+"&id="+a+"&prePage=home&tabIndex="+this.data.tabIndex+"&isAdvert="+!0}):wx.navigateTo({url:"/pages/sevenday/detail/index?cardid="+e.id+"&id="+a+"&prePage=home&tabIndex="+this.data.tabIndex})},swipeChange:function(t){var e=i.default.safeGet(t,"detail.current",t.target.dataset.index);switch(e){case 0:this.paging.type=n.default.BOARD_TYPE.NEW;break;case 1:this.paging.type=n.default.BOARD_TYPE.THUMBS_UP}var a=this.data.sdList;"change"!=t.type||a[n.default.BOARD_TYPE.NEW].length&&a[n.default.BOARD_TYPE.THUMBS_UP].length||(this.isRefresh=!0,this.fetchFlow()),this.setData({tabIndex:e})},listScrollTop:function(t){var e=this;this.setData({scrollTopClass:"animate-to-default"},(function(){setTimeout((function(){e.setData({scrollTopClass:""})}),1e3)}))},listScrollBottom:function(t){this.fetchSdList(this.paging.type)},refreshData:function(){var t=this;this.firstInsertNew=!0,this.setData({sdList:{0:[],1:[],2:[]}},(function(){t.paging[0]={page:1,timestamp:0,hasMore:!0},t.paging[1]={page:1,timestamp:0,hasMore:!0},t.paging[2]={page:1,timestamp:0,hasMore:!0},t.sdListId={},t.firstInsertNew=!0,t.firstInsertBeauty=!0,t.fetchFlow()}))},onPullDownRefresh:function(){r.default.getCloudData(this),this.isRefresh=!0,this.refreshData()},listScroll:function(t){var e=this;return t.detail.scrollTop>this.preScrollTop&&t.detail.scrollTop>50&&"default"==this.scrollStatus?(this.preScrollTop=t.detail.scrollTop,this.setData({scrollTopClass:"animate-to-top"},(function(){e.scrollStatus="top"}))):t.detail.scrollTop<50&&"top"==this.scrollStatus?(this.preScrollTop=t.detail.scrollTop,this.setData({scrollTopClass:"animate-to-default"},(function(){e.scrollStatus="default"}))):void 0},convertSdNewList:function(t,i,s){var n=i.data,r=n.myCards,o=n.rankList,c=[].concat(e(o)),u=a({},s),l=i.paging.timestamp;return 1===this.paging[t].page&&this.filterFreshCards(l,r).reverse().forEach((function(e){u[t].unshift(e)})),r.length&&(c=o.filter((function(t){return t.userId!=d.$user.userId}))),{newRankList:c,newSdList:u}},fetchFlow:function(){var t=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function i(s,n){try{var r=e[s](n),o=r.value}catch(t){return void a(t)}if(!r.done)return Promise.resolve(o).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(o)}("next")}))}}(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.paging.type!==n.default.BOARD_TYPE.NEW){e.next=3;break}return e.next=3,t.fetchSdList(n.default.BOARD_TYPE.RECOMMEND);case 3:return e.next=5,t.fetchSdList(t.paging.type);case 5:case"end":return e.stop()}}),e,t)})))()},adminApproveTap:function(t){var e=this,a=t.target,i=(void 0===a?{}:a).dataset,s=void 0===i?{}:i,n=s.id,r=void 0===n?"":n,o=s.type,c=void 0===o?"":o;d.request().post("/media/activity/uni/card/manager/approve").header({token:d.$user.token}).query({cardId:r,activityType:this.data.id,type:Number(c)}).host("api").end().then((function(t){(t=t.body)&&t.success?e.toast("操作成功"):e.toast("操作失败")})).catch((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.toast(t.message||"网络链接失败，请稍后重试")}))},adminTopTap:function(t){var e=this,a=t.target,i=(void 0===a?{}:a).dataset,s=void 0===i?{}:i,n=s.id,r=void 0===n?"":n,o=s.type,c=void 0===o?"":o;d.request().post("/media/activity/uni/card/manager/top").header({token:d.$user.token}).query({cardId:r,activityType:this.data.id,type:Number(c)}).host("api").end().then((function(t){(t=t.body)&&t.success?(e.toast("操作成功"),e.refreshData()):e.toast("操作失败")})).catch((function(t){e.toast("网络链接失败，请稍后重试")}))},fetchSdList:function(t){var e=this;if(!this.isRequesting&&this.paging[t].hasMore){this.loading(),this.isRequesting=!0;var i=a({},this.paging,{type:t,activityType:this.options.id}),n=s.default.fetchBoardList(i),o=r.default.getServerData(this.options.id),d=[n];return(!this.advertCardList||this.data.server||this.isRefresh)&&(d.push(o),this.isRefresh=!1),Promise.all(d).then((function(a){if(e.loading(!1),!a[0].success)return e.isRequesting=!1,{};var i=e.data.sdList,s=(a[0]&&a[0].data).rankList,n=([].concat(s),[]);if(e.advertCardList&&!a[2]&&(n=e.handleInsertAdvert(e.advertCardList,t,e.data.server)),a[2]&&!a[2].error&&a[1]&&"collection.get:ok"==a[1].errMsg&&0!==a[2].length){e.advertCardList=[].concat(a[2]);var r=a[1].data[0]&&a[1].data[0].server||{};e.proposeCardOrder=r&&r.proposeCards||"",r&&e.setData({rankNum:r&&r.rankNum||""}),n=a[2]||{}}return i=e.handelSDList(t,s,n,i),e.setData({sdList:i},(function(){setTimeout((function(){e.setData({showTipAnimation:!0})}),1e3)})),e.paging[t].page++,e.paging[t].timestamp=a[0]&&a[0].paging&&a[0].paging.timestamp,e.paging[t].hasMore=a[0]&&a[0].paging&&a[0].paging.hasMore,e.isRequesting=!1,a})).catch((function(t){e.isRequesting=!1,e.toast("请求失败，请稍后重试")}))}},handelSDList:function(t,e,a,i){var s=this,n=[];if(0==t){var r=[].concat(e),o=0;0!==r.length&&0!==a.length&&a.forEach((function(t){t.rank<=e[e.length-1].rank&&t.rank>=e[0].rank&&e.forEach((function(e,a){e.rank==t.rank&&(r.splice(a+o,0,t),o+=1)}))})),i[t]=i[t].concat(r)||[],n=[].concat(r)}else if(1==t)n=[].concat(e),i[t]=i[t].concat(e)||[],this.firstInsertNew&&(n=a.concat(i[t]),i[t]=a.concat(i[t]),this.firstInsertNew=!1);else if(2==t){var d=this.proposeCardOrder&&this.proposeCardOrder.split(",");d&&0!==a.length?d.forEach((function(s){var r;(r=/^ad/.test(s)?a.find((function(t){return t._id===s})):e.find((function(t){return t.id===+s})))&&(n=n?n.concat(r):[].concat(r),i[t]=i[t]?i[t].concat(r):[].concat(r))})):(i[t]=[].concat(e),n=[].concat(e))}return n.forEach((function(e){var a="id";e.id||(a="_id"),s.sdListId[t]?s.sdListId[t].push(e[a]):s.sdListId[t]=[].concat(e[a])})),i},handleAdvert:function(t,e){var a=[];return t[e]&&0!==t[e].fileList.length&&t[e].fileList.forEach((function(t){a.push(t.url)})),a},updateBlessIcon:function(t,e,a){var i=this;Object.keys(this.sdListId).forEach((function(a){var s=i.sdListId[a].indexOf(t);-1!==s&&i.data.sdList[a]&&i.data.sdList[a][s]&&(i.data.sdList[a][s].isSuccess="active"==e,setTimeout((function(){i.data.sdList[a][s].isSuccess=0}),2500),e&&(i.data.sdList[a][s].isApproved=1,i.data.sdList[a][s].approve++))})),this.setData({sdList:this.data.sdList},(function(){a&&a()}))},getApproveState:function(t){var a=this.paging.type,i=this.data.sdList;return((a===n.default.BOARD_TYPE.NEW?[].concat(e(i[n.default.BOARD_TYPE.NEW]),e(i[n.default.BOARD_TYPE.RECOMMEND])):i[this.paging.type]).find((function(e){return/^ad/.exec(t)?e._id==t:e.id==t}))||{}).isApproved},getApproveData:function(t,a){var i=this.paging.type,s=this.data.sdList;return((i===n.default.BOARD_TYPE.NEW?[].concat(e(s[n.default.BOARD_TYPE.NEW]),e(s[n.default.BOARD_TYPE.RECOMMEND])):s[this.paging.type]).find((function(e){return e._id==t}))||{})[a]},advertApprove:function(t){var e=this,a=t.currentTarget.dataset.id;return this.stats("b_movie_favhkc6a_mc",{id:this.options.id}),d.checkLogin({success:function(){var t=e.getApproveState(a);if(t&&e.toast("送出去的赞，不能收回哦~"),!t)if(e.isSendApprove)e.toast("操作过于频繁，请稍后再试");else{e.isSendApprove=!0,setTimeout((function(){e.isSendApprove=!1}),1e3);var i={id:a,activityId:e.data.id,approveUserAvatar:d.$user.wxUserInfo.userInfo.avatarUrl};r.default.setApprove(i).then((function(t){if(t.success)e.updateBlessIcon(a,"active"),setTimeout((function(){e.updateBlessIcon(a)}),2500);else{var i=t.info;e.isSendApprove=!1,e.toast(i||"请求失败，请稍后重试")}}))}}})},execApprove:function(t){var e=this,a=t.currentTarget.dataset.id;return this.stats("b_movie_favhkc6a_mc",{id:this.options.id}),d.checkLogin({success:function(){var t=e.getApproveState(a);if(t&&e.toast("送出去的赞，不能收回哦~"),e.approveEnabled&&!t)return e.approveEnabled=!1,s.default.approve(a,!t,0,s.default.getPublicParams()).then((function(t){if(t&&t.success){var i=t.data,s=i.firstCoupon,n=i.value,r=i.title,o=i.reminder;o&&e.toast(o),e.updateBlessIcon(a,"active",(function(){n&&(e.firstCoupon=s,e.setData({showModal:!0,priceLabel:r,priceValue:n/100})),e.approveEnabled=!0}))}else{e.approveEnabled=!0;var d=t.errRes&&t.errRes.message;e.toast(d||"请求失败，请稍后重试")}})).catch((function(t){e.approveEnabled=!0,e.toast(t.message||"请求失败，请稍后重试")}))}})},filterFreshCards:function(t,e){return e.length?e.filter((function(e){return+e.created>t-18e6})):e},onBannerChange:function(t){},clickBanner:function(){if(this.data.bannerLink){var t,e=this.data.bannerLink,a=e.split("//");t=1!==a.length?"/"+a[a.length-1]:e,wx.navigateTo({url:t})}},closeRule:function(){this.setData({showRuleModal:!1})},onSurprise:function(){var t=(this.data.activityData.indexList||{}).surpriseContent;t&&this.toast(t)},loadFont:function(){var t=d.systemInfoSync().SDKVersion||"1.9.9";i.default.compareVersion(t,"2.1.0")>=0&&wx.loadFontFace({family:"dincondensed",source:'url("https://s3plus.sankuai.com/v1/mss_0f5aa40c292e469aafe7e9de7972ca96/wxappstatic01/dincondensed.ttf")'})},dealCloudData:function(t){if("prod"==d.getApiEnv()){var e=t.data&&t.data.data&&t.data.data.common||{},i=new Date,n=new Date(e.validtime[0]);if(i>new Date(e.validtime[1])||i<n||2!==e.status)return void this.setData({nullData:!0})}var r={};if(t.data&&t.data.data){var o=t.data.data.custom;r=a({},void 0===o?{}:o)}var c=r.indexList.rulePanel||"";r.indexList&&r.indexList.rulePanel&&!Array.isArray(r.indexList.rulePanel)&&(c=r.indexList.rulePanel.split(/；|;/)||[]),r.indexList?r.indexList.rulePanel=c:r.indexList={rulePanel:[]};var u=s.default.getBlessIcon(r);wx.setNavigationBarTitle({title:d.getPropSafely("common.title",r,"")});var l=d.getPropSafely("indexList.activityBanner",r,[]);l&&"string"==typeof l&&(l=[l]),this.setData({activityData:r,bannerData:l,bannerLink:d.getPropSafely("indexList.bannerLink",r,""),firstLoginGuide:d.getPropSafely("indexList.firstLoginGuide",r,""),blessIcon:u})},catchtouch:function(t){t.stopPropagation()},closeDialog:function(){var t=this;this.setData({showModal:!1},(function(){t.firstCoupon&&t.toast(t.data.activityData.common&&t.data.activityData.common.pageCouponLimitContent)}))},collectFormId:function(t){d.collectFormId(t.detail.formId)},doNothing:function(){},closeTipImage:function(){this.setData({showTipImage:!1})},fetchMsgData:function(){var t=this;d.request().get("/media/activity/uni/card/"+this.options.id+"/approve/coupon.json").host("api").end().then((function(e){if((e=e.body).data&&e.data.length>0){var a=e.data.map((function(t){return{pic_url:t.avatarUrl,message:t.nickName+" 点赞获得 "+Number((t.value/100).toFixed(2))+" 元立减金",value:t.value}}));t.msgList=a,t.setMsgFlash()}}))},setMsgFlash:function(){var t=this,e=0;this.clearMessageInterval(),this.setData({message:this.msgList[e]}),this.messageInterval=setInterval((function(){t.setData({message:""},(function(){t.setData({message:t.msgList[e]})})),++e>=t.msgList.length&&(e=0)}),3e3)},clearMessageInterval:function(){this.messageInterval&&(clearInterval(this.messageInterval),this.messageInterval=null)},deleteImage:function(t){var e=this,a=t.currentTarget.dataset.itemid;a&&wx.showModal({title:"删除确认",content:"确认删除当前图片？",success:function(t){t.confirm&&d.request().post("/media/activity/uni/card/activitytype/manager/delete.json").header({token:d.$user.token}).send({activityType:e.options.id,deleteCardIds:a}).host("api").end().then((function(t){if(t.body.success){var i=e.data.sdList;for(var s in i)i[s]&&i[s].length>0&&(i[s]=i[s].filter((function(t){return t.id!=a})));e.setData({sdList:i})}}))}})},isUserAdmin:function(t){var e=this;d.request().get("/media/activity/uni/card/manager").header({"content-type":"application/json"}).query({activityType:t}).host("api").end().then((function(t){if((t=t.body)&&t.success){var a=t.data,i=void 0===a?[]:a;e.setData({isAdmin:!!(i&&i.findIndex((function(t){return Number(t)===getApp().$user.userId}))>=0)})}else e.setData({isAdmin:!1})})).catch((function(t){e.setData({isAdmin:!1})}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/sevenday/home/index.js'});require("pages/sevenday/home/index.js");$gwx30_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_2 || [];
function gz$gwx30_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seven-day-container'])
Z([a,[3,'background-color: '],[[6],[[6],[[6],[[7],[3,'activityData']],[3,'common']],[3,'photoBgColor']],[3,'hex']]])
Z([[2,'!'],[[7],[3,'nullData']]])
Z([3,'confess-records'])
Z([3,'item'])
Z([[7],[3,'myCards']])
Z([3,'index'])
Z([[2,'=='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]])
Z([[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'tabIndex',[[7],[3,'tabIndex']]]],[[8],'activityData',[[7],[3,'activityData']]]],[[8],'blessIcon',[[7],[3,'blessIcon']]]],[[8],'activeTab',[[7],[3,'activeTab']]]],[[8],'id',[[7],[3,'id']]]])
Z([3,'express-card'])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[2,'=='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,1]])
Z(z[8])
Z(z[9])
Z([[9],[[9],[[10],[[7],[3,'sevenDayTab']]],[[8],'activeTab',[[7],[3,'activeTab']]]],[[8],'activityData',[[7],[3,'activityData']]]])
Z([3,'seven-day-tab-bar'])
Z([[7],[3,'nullData']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_2=true;
var x=['./pages/sevenday/mine/index.wxml','../tpl/sevenDay/seven-day-tab-bar.wxml','../tpl/sevenDay/_expressCard.wxml','../tpl/sevenDay/_moneyModal.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_2_1()
var fWD=e_[x[0]].i
var cXD=e_[x[0]].j
_ai(fWD,x[1],e_,x[0],1,1)
_ai(fWD,x[2],e_,x[0],1,55)
_ai(fWD,x[3],e_,x[0],1,104)
var hYD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,2,e,s,gg)){oZD.wxVkey=1
var o2D=_n('view')
_rz(z,o2D,'class',3,e,s,gg)
var l3D=_v()
_(o2D,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_v()
_(b7D,x9D)
if(_oz(z,7,e6D,t5D,gg)){x9D.wxVkey=1
var o0D=_v()
_(x9D,o0D)
var fAE=_oz(z,9,e6D,t5D,gg)
var cBE=_gd(x[0],fAE,e_,d_)
if(cBE){
var hCE=_1z(z,8,e6D,t5D,gg) || {}
var cur_globalf=gg.f
o0D.wxXCkey=3
cBE(hCE,hCE,o0D,gg)
gg.f=cur_globalf
}
else _w(fAE,x[0],1,443)
}
x9D.wxXCkey=1
return b7D
}
l3D.wxXCkey=2
_2z(z,5,a4D,e,s,gg,l3D,'item','index','index')
var oDE=_v()
_(o2D,oDE)
var cEE=function(lGE,oFE,aHE,gg){
var eJE=_v()
_(aHE,eJE)
if(_oz(z,13,lGE,oFE,gg)){eJE.wxVkey=1
var bKE=_v()
_(eJE,bKE)
var oLE=_oz(z,15,lGE,oFE,gg)
var xME=_gd(x[0],oLE,e_,d_)
if(xME){
var oNE=_1z(z,14,lGE,oFE,gg) || {}
var cur_globalf=gg.f
bKE.wxXCkey=3
xME(oNE,oNE,bKE,gg)
gg.f=cur_globalf
}
else _w(oLE,x[0],1,680)
}
eJE.wxXCkey=1
return aHE
}
oDE.wxXCkey=2
_2z(z,11,cEE,e,s,gg,oDE,'item','index','index')
_(oZD,o2D)
}
var fOE=_v()
_(hYD,fOE)
var cPE=_oz(z,17,e,s,gg)
var hQE=_gd(x[0],cPE,e_,d_)
if(hQE){
var oRE=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
fOE.wxXCkey=3
hQE(oRE,oRE,fOE,gg)
gg.f=cur_globalf
}
else _w(cPE,x[0],1,833)
var c1D=_v()
_(hYD,c1D)
if(_oz(z,18,e,s,gg)){c1D.wxVkey=1
}
oZD.wxXCkey=1
c1D.wxXCkey=1
_(r,hYD)
_ic(x[4],e_,x[0],e,s,r,gg);
fWD.pop()
fWD.pop()
fWD.pop()
cXD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3]],ic:[x[4]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/mine/index.wxml'] = [$gwx30_XC_2, './pages/sevenday/mine/index.wxml'];else __wxAppCode__['pages/sevenday/mine/index.wxml'] = $gwx30_XC_2( './pages/sevenday/mine/index.wxml' );
	;__wxRoute = "pages/sevenday/mine/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/sevenday/mine/index.js";define("pages/sevenday/mine/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var a=t(require("../scripts/seven-day")),n=t(require("../../../constant/seven-day")),s=t(require("../../../scripts/utils")),i=t(require("../scripts/getclouddata")),o=require("../tpl/sevenDay/seven-day-tab-bar.js"),r=getApp(),c=n.default.DOMAIN_S;r.MoviePage({val_cid:"c_movie_vlqh4q3a",data:{activeTab:"mine",myCards:[],tabIndex:1,rankFlag:!0},approveEnabled:!0,onShow:function(){var t=this;r.systemInfo().then((function(e){var a=e.windowHeight,n=e.windowWidth;t.setData({deviceInfo:e,editImageHeight:750*a/n-336})})),this.fetchData()},onLoad:function(t){var e=this;this.options=t,this.setData({id:t.id}),i.default.getCloudData(this),this.loadFont(),this.sevenDayTab=new o({page:this}),r.$user.token?this.fetchData():r.checkLogin({success:function(){e.fetchData()}})},gotoDetail:function(t){var e=t.currentTarget.dataset,a=this.options.id;wx.navigateTo({url:"/pages/sevenday/detail/index?cardid="+e.id+"&id="+a})},fetchData:function(){var t=this,a=this.options.id;r.request().get(c+"/media/activity/uni/"+a+"/card/mine.json").header({Token:r.$user.token,"content-type":"application/json"}).end().then((function(t){return t.body})).then((function(e){if(e&&e.success){var a=(e&&e.data).myCards;if(!a||0==a.length)return void t.setData({nullData:!0});a.forEach((function(t){t.userId===r.$user.userId&&(t.userNickname=r.$user.wxUserInfo.userInfo.nickName,t.userAvatarUrl=r.$user.wxUserInfo.userInfo.avatarUrl)})),t.setData({myCards:a})}})).catch((function(t){console.log(e)}))},getApproveState:function(t){return this.data.myCards.find((function(e){return e.id==t})).isApproved},updateApproveState:function(t,e){var a=this.data.myCards;a.map((function(a){return a.id==t&&(a.isApproved=e?1:0,e?a.approve++:a.approve--),a})),this.setData({myCards:a})},updateBlessIcon:function(t,e){var a=this.data.myCards;a.map((function(a){return a.id==t&&(a.isSuccess="active"===e),a})),this.setData({myCards:a})},execApprove:function(t){var e=this,n=t.currentTarget.dataset.id;return this.stats("b_movie_p2twnfcp_mc",{id:this.data.id}),r.checkLogin({success:function(){if(e.approveEnabled){e.approveEnabled=!1;var t=e.getApproveState(n);return a.default.approve(n,!t,0,a.default.getPublicParams()).then((function(a){if(a&&a.success){var s=a.data,i=s.first,o=s.value,r=s.title,c=s.reminder;e.updateApproveState(n,!t),i&&e.toast(e.data.activityData.common.pageCouponLimitContent),c&&e.toast(c),t||(e.updateBlessIcon(n,"active"),setTimeout((function(){e.updateBlessIcon(n)}),2500)),e.setData({myCards:e.data.myCards},(function(){o?setTimeout((function(){e.setData({showModal:!0,priceLabel:r,priceValue:o/100}),e.approveEnabled=!0}),2500):setTimeout((function(){e.approveEnabled=!0}),2500)}))}else{e.approveEnabled=!0;var d=a.errRes&&a.errRes.message;e.toast(d||"请求失败，请稍后重试")}})).catch((function(t){e.approveEnabled=!0,e.toast(t.message||"请求失败，请稍后重试")}))}}})},loadFont:function(){var t=r.systemInfoSync().SDKVersion||"1.9.9";s.default.compareVersion(t,"2.1.0")>=0&&wx.loadFontFace({family:"dincondensed",source:'url("https://s3plus.sankuai.com/v1/mss_0f5aa40c292e469aafe7e9de7972ca96/wxappstatic01/dincondensed.ttf")',success:console.log})},dealCloudData:function(t){var e=t.data&&t.data.data&&t.data.data.custom||{},n=a.default.getBlessIcon(e);wx.setNavigationBarTitle({title:e.common&&e.common.title||""}),this.setData({activityData:e,blessIcon:n})},closeDialog:function(){this.setData({showModal:!1})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/sevenday/mine/index.js'});require("pages/sevenday/mine/index.js");$gwx30_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_3 || [];
function gz$gwx30_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sd-my-pro-container'])
Z([[7],[3,'previewEditedImage']])
Z([[2,'=='],[[7],[3,'modalType']],[1,'editImageContainer']])
Z([a,[3,'edit-image-container safe-area-bottom '],[[2,'?:'],[[6],[[7],[3,'pasterObj']],[[7],[3,'selectedTplType']]],[1,'edit-image-container-high'],[1,'']]])
Z([3,'edit-image-scroll'])
Z([3,'changeTepType'])
Z([3,'image-item'])
Z([3,'original'])
Z([[2,'=='],[1,'original'],[[7],[3,'selectedTplType']]])
Z([[7],[3,'pasterPreviewList']])
Z([3,'index'])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'selectedTplType']]])
Z([[6],[[7],[3,'pasterObj']],[[7],[3,'selectedTplType']]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_3=true;
var x=['./pages/sevenday/myprofession/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_3_1()
var oTE=e_[x[0]].j
var lUE=_n('view')
_rz(z,lUE,'class',0,e,s,gg)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,1,e,s,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(lUE,tWE)
if(_oz(z,2,e,s,gg)){tWE.wxVkey=1
var eXE=_n('view')
_rz(z,eXE,'class',3,e,s,gg)
var oZE=_mz(z,'scroll-view',['scrollX',-1,'class',4],[],e,s,gg)
var x1E=_mz(z,'view',['bindtap',5,'class',1,'data-id',2],[],e,s,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,8,e,s,gg)){o2E.wxVkey=1
}
o2E.wxXCkey=1
_(oZE,x1E)
var f3E=_v()
_(oZE,f3E)
var c4E=function(o6E,h5E,c7E,gg){
var l9E=_mz(z,'view',['bindtap',11,'class',1,'data-id',2],[],o6E,h5E,gg)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,14,o6E,h5E,gg)){a0E.wxVkey=1
}
a0E.wxXCkey=1
_(c7E,l9E)
return c7E
}
f3E.wxXCkey=2
_2z(z,9,c4E,e,s,gg,f3E,'item','index','index')
_(eXE,oZE)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,15,e,s,gg)){bYE.wxVkey=1
}
bYE.wxXCkey=1
_(tWE,eXE)
}
aVE.wxXCkey=1
tWE.wxXCkey=1
_(r,lUE)
_ic(x[1],e_,x[0],e,s,r,gg);
oTE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/myprofession/index.wxml'] = [$gwx30_XC_3, './pages/sevenday/myprofession/index.wxml'];else __wxAppCode__['pages/sevenday/myprofession/index.wxml'] = $gwx30_XC_3( './pages/sevenday/myprofession/index.wxml' );
	;__wxRoute = "pages/sevenday/myprofession/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/sevenday/myprofession/index.js";define("pages/sevenday/myprofession/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(n,i){try{var s=t[n](i),o=s.value}catch(e){return void a(e)}if(!s.done)return Promise.resolve(o).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(o)}("next")}))}}var t,a=require("../../../scripts/axios"),r=require("../scripts/getclouddata"),n=(t=r)&&t.__esModule?t:{default:t},i=getApp();i.MoviePage({val_cid:"c_movie_h9tks90j",data:{modalType:"editImageContainer",previewEditedImage:!1,selectedTplType:"original",imageModal:"widthFix",userInfo:null,curPaster:{},curPasterKeyListMap:{},swiperCurrent:0,imageInfoList:[],previewImgList:[],scrollTop:0},releaseConfessionsCreating:!1,deleteIcon:{},handleScroll:function(e){this.setData({scrollTop:e.detail.scrollTop})},onLoad:function(e){var t=this;this.options=e;var a=this.options.id,r=this;this.setData({id:a,userInfo:i.$user.wxUserInfo.userInfo});var s=wx.createSelectorQuery();s.select("#deletePaster").boundingClientRect(),s.exec((function(e){var a=e[0];t.deleteIcon=a})),n.default.getCloudData(this),i.systemInfo().then((function(e){r.setData({systemInfo:e})}))},dealCloudData:function(e){var t=this,a=e.data&&e.data.data&&e.data.data.custom||{},r=a.paster,n=a.common;if(wx.setNavigationBarTitle({title:n&&n.title||""}),r&&r.pasterSwitch){var i=r.theme||{},s=Object.keys(i).map((function(e){for(var a=i[e],r=a.title,n=a.name,s=a.paster,o=0;o<s.length;o++)!function(a){var r={};wx.getImageInfo({src:s[a],success:function(n){r.width=n.width,r.height=n.height,r.src=n.path,i[e].paster[a]=r,t.setData({pasterObj:i})}})}(o);return{id:e,name:n,img:r}}));this.setData({pasterObj:i,pasterPreviewList:s,selectedTplType:"original"})}},onShow:function(){var e=this;this.setData({modalType:"editImageContainer",selectedTplType:"original",imageInfoList:[],curPaster:{},curPasterKeyListMap:{},hasPaster:!1});var t=i.get("confessionSelectedImgs").map((function(e){return i.wx2promiseify(wx.getImageInfo,{src:e,success:function(e){return e}})}));Promise.all(t).then((function(t){var a=e.data.systemInfo.screenWidth,r={};t=t.map((function(e,t){return r["canvas-"+t]=wx.createCanvasContext("canvas-"+t),e.w=a,e.h=Math.floor(e.height*a/e.width),e})),e.setData({imageInfoList:t,canvasMap:r})}))},upLoadFile:function(e,t,r){var n=this.data.id;return r&&this.loading("正在上传"),i.wx2promiseify(wx.uploadFile,{url:a.sevenDayDomain+"/"+n+"/upload.json",filePath:t,name:"file",header:{token:i.$user.token,"content-type":"multipart/form-data"},formData:{fileType:e}})},changeTepType:function(e){var t=e.currentTarget.dataset.id,a=this.data,r=a.curPasterKeyListMap,n=a.swiperCurrent;"original"==t&&(r[n]=[]),this.setData({selectedTplType:t,curPasterKeyListMap:r,hasPaster:!(!Object.keys(r).length||!r[n].length)})},changeModalContainer:function(e){var t=e.currentTarget.dataset.modal,a={modalType:t};"editImageContainer"==t&&(a.previewEditedImage=!1),this.setData(a)},previewImageHandler:function(){var t=this;return e(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"预览图生成中",mask:!0}),e.next=3,t.createImg();case 3:wx.hideLoading(),t.setData({previewEditedImage:!0,modalType:null});case 5:case"end":return e.stop()}}),e,t)})))()},releaseConfessions:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,r,n,s;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.releaseConfessionsCreating){e.next=4;break}t.releaseConfessionsCreating=!0,e.next=5;break;case 4:return e.abrupt("return");case 5:return wx.showLoading({title:"生成中",mask:!0}),e.next=8,t.createImg();case 8:return a=e.sent,r=a.map((function(e){return t.upLoadFile(0,e,!0).then((function(e){return JSON.parse(e.data).data.id}))})),e.next=12,Promise.all(r).then((function(e){return wx.hideLoading(),[].concat(e.join(","))})).catch((function(e){wx.hideLoading(),t.loading(!1),t.toast("图片上传失败")}));case 12:(n=e.sent).length&&((s=i.get("confessionReleaseObj")||{}).imgUrlList=(s.imgUrlList||[]).concat(a),s.imgIdList=(s.imgIdList||[]).concat(n),i.set("confessionReleaseObj",s),wx.redirectTo({url:"/pages/sevenday/release/index?id="+t.data.id+"&hasConfession="+(Object.keys(t.data.curPasterKeyListMap).length>0)}));case 14:case"end":return e.stop()}}),e,t)})))()},createImg:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var a,r,n,i,s,o,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return 2,a=t.data,r=a.imageInfoList,n=a.curPaster,i=a.curPasterKeyListMap,s=a.canvasMap,o=a.scrollTop,c=r.map((function(e,t){return new Promise((function(a){if(i&&i[t]){var r=2*e.w,c=2*e.h,u=[{src:e.path,top:0,left:0,width:r,height:c}];i[t]||(i[t]=[]),u=u.concat(i[t].map((function(e){return{src:n[e].src,top:2*(n[e].top+o),left:2*n[e].left,width:2*n[e].width,height:2*n[e].height}})));try{var h=s["canvas-"+t];u.forEach((function(e){h.drawImage(e.src,e.left,e.top,e.width,e.height)})),h.draw(!1,(function(){setTimeout((function(){wx.canvasToTempFilePath({x:0,y:0,width:2*e.w,height:2*e.h,destWidth:2*e.w,destHeight:2*e.h,canvasId:"canvas-"+t,success:function(e){a(e.tempFilePath)}})}))}),300)}catch(e){console.log("generate previewImg e:",e)}}else a(e.path)}))})),e.abrupt("return",Promise.all(c).then((function(e){return t.setData({previewImgList:e}),e})));case 4:case"end":return e.stop()}}),e,t)})))()},changeStickerPos:function(e){var t=this.data.curPaster,a=t[e.currentTarget.dataset.key];a.left=e.touches[0].clientX-a.width/2,a.top=e.touches[0].clientY-a.height/2,this.setData({curPaster:t})},beforeChangeStickerPos:function(e){this.setData({curPasterKey:e.currentTarget.dataset.key})},afterChangeStickerPos:function(e){var t=this.data,a=t.curPaster,r=t.curPasterKeyListMap,n=t.curPasterKey,i=t.swiperCurrent,s=this.deleteIcon,o=a[n],c=o.left+o.width/2,u=o.top+o.height/2+65,h=s.left+s.width/2,d=s.top+s.width/2;Math.sqrt(Math.pow(Math.abs(c-h),2)+Math.pow(Math.abs(u-d),2))<o.width/2+s.width/4&&(r[i].splice(r[i].indexOf(n),1),this.setData({curPasterKeyListMap:r,hasPaster:!(!Object.keys(r).length||!r[i].length)})),this.setData({curPasterKey:""})},addPaster:function(e){var t=this.data.systemInfo.pixelRatio,a=e.currentTarget.dataset,r=a.src,n=a.width,i=a.height,s=this.data,o=s.curPaster,c=s.curPasterKeyListMap,u=s.swiperCurrent,h=Math.random().toString(36).substr(2);o[h]={src:r,width:n/t,height:i/t,top:50,left:50},c[u]||(c[u]=[]),c[u].push(h),this.setData({curPaster:o,curPasterKeyListMap:c,hasPaster:!(!Object.keys(c).length||!c[u].length)})},onSelectedImgChange:function(e){this.setData({swiperCurrent:e.detail.current})},collectFormId:function(e){i.collectFormId(e.detail.formId)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/sevenday/myprofession/index.js'});require("pages/sevenday/myprofession/index.js");$gwx30_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_4 || [];
function gz$gwx30_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'modalType']],[1,'previewContainer']])
Z([[2,'<'],[[6],[[7],[3,'releaseImgs']],[3,'length']],[1,9]])
Z([[2,'!'],[[7],[3,'nullData']]])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_4=true;
var x=['./pages/sevenday/release/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_4_1()
var eBF=e_[x[0]].j
var bCF=_v()
_(r,bCF)
if(_oz(z,0,e,s,gg)){bCF.wxVkey=1
var oDF=_v()
_(bCF,oDF)
if(_oz(z,1,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
}
else{bCF.wxVkey=2
var xEF=_v()
_(bCF,xEF)
if(_oz(z,2,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
bCF.wxXCkey=1
eBF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/sevenday/release/index.wxml'] = [$gwx30_XC_4, './pages/sevenday/release/index.wxml'];else __wxAppCode__['pages/sevenday/release/index.wxml'] = $gwx30_XC_4( './pages/sevenday/release/index.wxml' );
	;__wxRoute = "pages/sevenday/release/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/sevenday/release/index.js";define("pages/sevenday/release/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../scripts/axios"),a=require("../scripts/getclouddata"),i=(e=a)&&e.__esModule?e:{default:e},s=getApp();s.MoviePage({val_cid:"c_movie_go76rhad",data:{professText:"",controlStatus:"ready",modalType:"editImageContainer",previewEditedImage:!1,autoPlay:!1,imageModal:"widthFix",baseLineWidth:0,userInfo:null,createTime:(0,t.formatTime)(Date.now(),"Y-M-D"),releaseImgs:[],imgheights:[],current:0,needCheckAuth:!1},deleteIcon:{},onLoad:function(e){this.options=e;var a=this.options,n=a.id,o=a.hasConfession,r=s.get("confessionReleaseObj");this.setData({id:n,hasConfession:o,userInfo:s.$user.wxUserInfo.userInfo,createTime:(0,t.formatTime)(Date.now(),"Y-M-D"),releaseImgs:r.imgUrlList,picIdList:r.imgIdList,professText:r.professText||""}),i.default.getCloudData(this)},dealCloudData:function(e){var t=(e.data&&e.data.data&&e.data.data.custom||{}).common;wx.setNavigationBarTitle({title:t&&t.title||""})},deletePhoto:function(e){var t=e.currentTarget.dataset.index,a=this.data,i=a.releaseImgs,n=a.picIdList;i.splice(t,1),n.splice(t,1),this.setData({releaseImgs:i,picIdList:n}),s.set("confessionReleaseObj",{imgUrlList:i,imgIdList:n})},createProfess:function(){var e=this;return s.$user.token?this.chooseImage():s.checkLogin({success:function(){e.chooseImage()}})},chooseImage:function(){var e=this,a=this.data,i=a.id,n=a.releaseImgs,o=a.picIdList,r=a.professText;s.request().get(t.sevenDayDomain+"/uni/"+i+"/card/mine.json").header({Token:s.$user.token,"content-type":"application/json"}).end().then((function(t){t.body,wx.chooseImage({count:1,success:function(t){console.log("res:",t);var a=t.tempFiles,i=[];a.forEach((function(t,a){t.size/1024/1024<10?i.push(t.path):e.page.toast("第"+a+"张照片超过了10M，已自动移除!")})),s.set("confessionSelectedImgs",i);var d={imgUrlList:n,imgIdList:o};r&&(d.professText=r),s.set("confessionReleaseObj",d),wx.redirectTo({url:"/pages/sevenday/myprofession/index?id="+e.data.id})}})}))},upLoadFile:function(e,a,i){var n=this,o=this.data.id,r=0===e?"图片":"录音";return i&&this.loading("正在上传"),s.wx2promiseify(wx.uploadFile,{url:t.sevenDayDomain+"/"+o+"/upload.json",filePath:a,name:"file",header:{token:s.$user.token,"content-type":"multipart/form-data"},formData:{fileType:e},success:function(e){return n.loading(!1),JSON.parse(e.data).data.id},fail:function(e){n.loading(!1),i&&n.toast(r+"上传失败")}})},textAreaInputHandler:function(e){var t=e.detail.value.replace(/\n/g,"");this.setData({professText:t})},changeModalContainer:function(e){var t=e.currentTarget.dataset.modal;this.setData({previewEditedImage:!1,previewImgURL:"",modalType:t})},createCard:function(e){var a=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function i(s,n){try{var o=t[s](n),r=o.value}catch(e){return void a(e)}if(!o.done)return Promise.resolve(r).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(r)}("next")}))}}(regeneratorRuntime.mark((function i(){var n,o,r,d,c,u;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!a.isRequesting){i.next=2;break}return i.abrupt("return");case 2:if(a.isRequesting=!0,n=e.currentTarget.dataset.sendtype,o=a.data,r=o.professText,d=o.picIdList,c=o.id,u=o.hasConfession,d.length){i.next=8;break}return a.toast("请添加图片～"),i.abrupt("return");case 8:u&&a.stats("b_movie_2h1u0wfg_mv",{id:c}),a.loading(!0),s.request().post(t.sevenDayDomain+"/uni/"+c+"/card.json").header("token",s.$user.token).query().send({content:r.trim(),picIds:d.join(","),sendType:n}).end((function(e,t){a.loading(!1),t.body.success?wx.redirectTo({url:"/pages/sevenday/detail/index?id="+c+"&tabIndex=0&showToast=true&cardid="+s.getPropSafely("body.data.id",t,0)+"&prePage=home"}):a.toast(t.body.error.message),a.isRequesting=!1}));case 11:case"end":return i.stop()}}),i,a)})))()},imageLoad:function(e){var t=750/(e.detail.width/e.detail.height),a=this.data.imgheights;a[e.target.dataset.id]=t,this.setData({imgheights:a})},onSwiperChange:function(e){this.setData({current:e.detail.current})},collectFormId:function(e){s.collectFormId(e.detail.formId)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/sevenday/release/index.js'});require("pages/sevenday/release/index.js");