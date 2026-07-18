var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packages/goods-list/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/count-down/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../cell/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-menu/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/field/index.json'] = {"component":true,"usingComponents":{"van-cell":"../cell/index","van-icon":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"van-icon":"_"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/search/index.json'] = {"component":true,"usingComponents":{"a":"../field/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/sticky/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/tab/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/tabs/index.json'] = {"component":true,"usingComponents":{"a":"../info/index","b":"../sticky/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../@vant/weapp/dist/sticky/index","b":"/packages/async-main/components/account/inject-protocol/index","c":"/pages/common/page-container/components/icon-nav/index","d":"/packages/async-minor/components/bi-list-icon/index","e":"/packages/async-minor/components/shop-pop-manager/index","f":"/custom-tab-bar-v2/index","g":"../../../../../../tag/exensions/search-bar/widgets/search-bar-main/rt/index","h":"../../../../../../tag/exensions/filter-bar/widgets/filter-bar-main/rt/index","i":"../../../../../../tag/exensions/share-tab/widgets/share-tab-main/rt/index","j":"../../../../../../tag/exensions/dc-goods/widgets/dc-goods-main/rt/index","k":"/packages/async-main/@vant/weapp/dist/toast/index","l":"/packages/async-main/@vant/weapp/dist/notify/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_","e":"_","k":"_","l":"_"}};
		__wxAppCode__['packages/goods-list/all/index.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"a":"/packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index","b":"/packages/async-main/@vant/weapp/dist/toast/index","c":"/packages/async-main/@vant/weapp/dist/dialog/index","d":"./../../async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main","e":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","f":"./../../async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main","g":"./../../async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main","h":"./../../async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget","i":"./../rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase","j":"./../../async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main","k":"./../../async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main","l":"../../async-tee/@y-open/vt/native/weapp/toast/index/index","m":"../../async-tee/@y-open/vt/native/weapp/dialog/index/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","d":"_","f":"_","g":"_","h":"_","j":"_","k":"_","l":"_","m":"_"}};
		__wxAppCode__['packages/goods-list/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/external-sku/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/components/feature-sku/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/components/filter-bar/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/icon/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/components/recommend/components/ump-tags/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/tag/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/recommend/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-usecenter/components/showcase/title/index","b":"../../../async-minor/components/showcase/captain-components/recommend/index","c":"../../../async-main/components/feature-sku/index","d":"./components/ump-tags/index","e":"../../../async-minor/components/showcase/captain-components/list/index","_":"../../../../components/_/index"},"componentGenerics":{"goods-item-corner-mark":true},"componentPlaceholder":{"a":"_","b":"_","c":"_","e":"_"}};
		__wxAppCode__['packages/goods-list/components/share-floating/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/overlay/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/components/share-tab/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/icon/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/actions/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/actions/checkbox/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/checkbox/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/actions/stamp/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/actions/status/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/content/content-body/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/content/content-box/index.json'] = {"component":true,"usingComponents":{"a":"../content-body/index","b":"../../description/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/coupon-box/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/description/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/count-down/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-body/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-box/index.json'] = {"component":true,"usingComponents":{"a":"../discount-body/index","b":"../../description/index","_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/components/ump/coupon/index.json'] = {"component":true,"usingComponents":{"a":"./coupon-box/index","b":"./discount-info/discount-box/index","c":"./actions/stamp/index","d":"./content/content-box/index","e":"./actions/button/index","f":"./actions/checkbox/index","g":"./actions/status/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/dc/goods/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/layout/layout","b":"/@y/dt/src/captain/layout/layout-item","c":"/@y/dt/src/captain/item-card/index","d":"/@y-open/vt/dist/list/index","e":"./components/ump-tags/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","c":"./../goods-recommend/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		__wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index.weapp","b":"/packages/async-tee/@y-open/vt/native/weapp/icon/index/index","c":"./../components/goods-showcase-item/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../../components/ump/coupon/index","b":"../../../../../../../@vant/weapp/dist/count-down/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"/components/account/user-authorize/index","e":"../../../../../../../common/components/theme-view/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../../@vant/weapp/dist/count-down/index","b":"../../../../../../../common/components/theme-view/index","c":"/components/account/user-authorize/index","d":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.json'] = {"component":true,"usingComponents":{"a":"./components/expansion/index","b":"./components/putaway/index","c":"/packages/async-main/@vant/weapp/dist/toast/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.json'] = {"navigationBarTitleText":"商品搜索","usingComponents":{"_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.json'] = {"navigationBarTitleText":"商品搜索","usingComponents":{"a":"../../../../../../components/recommend/index","b":"/packages/async-main/components/account/inject-protocol/index","c":"/pages/common/page-container/components/icon-nav/index","d":"/packages/async-minor/components/bi-list-icon/index","e":"../../../components/search-coupons/index","f":"/packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main","g":"/packages/async-main/@vant/weapp/dist/toast/index","h":"/packages/async-main/@vant/weapp/dist/notify/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_","f":"_","g":"_","h":"_"}};
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.json'] = {"navigationBarTitleText":"商品搜索","usingComponents":{"a":"../../../components/keys-map/index","b":"../../../../../../@vant/weapp/dist/sticky/index","c":"../../../../../../tag/exensions/filter-bar/widgets/filter-bar-main/rt/index","d":"../../../../../../tag/exensions/dc-goods/widgets/dc-goods-main/rt/index","e":"../../../../../../@vant/weapp/dist/search/index","f":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"f":"_"}};
		__wxAppCode__['packages/goods-list/search-result/index.json'] = {"navigationBarTitleText":"商品搜索","usingComponents":{"a":"/packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index","b":"/packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index","c":"/packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index","d":"/packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index","e":"/packages/async-main/@vant/weapp/dist/toast/index","f":"/packages/async-main/@vant/weapp/dist/dialog/index","g":"./../../async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget","h":"./../rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase","i":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","j":"./../../async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main","k":"./../../async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main","l":"../../async-tee/@y-open/vt/native/weapp/toast/index/index","m":"../../async-tee/@y-open/vt/native/weapp/dialog/index/index","_":"../../../components/_/index"},"componentPlaceholder":{"e":"_","f":"_","g":"_","j":"_","k":"_","l":"_","m":"_"}};
		__wxAppCode__['packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../components/filter-bar/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../@vant/weapp/dist/sticky/index","b":"../../../../../../@vant/weapp/dist/tag/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"../../../../../../@vant/weapp/dist/tab/index","e":"../../../../../../@vant/weapp/dist/tabs/index","f":"../../../../../../@vant/weapp/dist/dropdown-menu/index","g":"../../../../../../@vant/weapp/dist/dropdown-item/index","h":"/packages/async-main/components/account/inject-protocol/index","i":"/pages/common/page-container/components/icon-nav/index","j":"/packages/async-minor/components/bi-list-icon/index","k":"/packages/async-minor/components/shop-pop-manager/index","l":"../../../../search-bar/widgets/search-bar-main/rt/index","m":"../../../../filter-bar/widgets/filter-bar-main/rt/index","n":"../../../../share-tab/widgets/share-tab-main/rt/index","o":"../../../../dc-goods/widgets/dc-goods-main/rt/index","p":"../../../../shop-block/widgets/shop-block-main/rt/index","q":"/packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main","r":"/packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main","s":"/ext-tee-wsc-dc/extensions/showcase-container/rt/ShowcaseContainer","t":"/packages/async-main/@vant/weapp/dist/toast/index","u":"/packages/async-main/@vant/weapp/dist/notify/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_","h":"_","j":"_","k":"_","q":"_","r":"_","t":"_","u":"_"}};
		__wxAppCode__['packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-usecenter/components/showcase/search/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../components/share-floating/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../components/share-tab/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"/pages/common/page-container/components/shop/index","_":"../../../../../../../../components/_/index"}};
		__wxAppCode__['packages/goods-list/tag/index.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"a":"/packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index","b":"/packages/async-main/@vant/weapp/dist/toast/index","c":"/packages/async-main/@vant/weapp/dist/dialog/index","d":"./../../async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main","e":"./../../async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main","f":"./../../async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget","g":"./../rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase","h":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","i":"./../../async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main","j":"./../../async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main","k":"../../async-tee/@y-open/vt/native/weapp/toast/index/index","l":"../../async-tee/@y-open/vt/native/weapp/dialog/index/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","d":"_","e":"_","f":"_","i":"_","j":"_","k":"_","l":"_"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./packages/goods-list/@vant/weapp/dist/field/index.wxml"]=["./packages/goods-list/@vant/weapp/dist/field/input.wxml","./packages/goods-list/@vant/weapp/dist/field/textarea.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3 || [];
function gz$gwx3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_1
__WXML_GLOBAL__.ops_cached.$gwx3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_1
}
function gz$gwx3_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_2)return __WXML_GLOBAL__.ops_cached.$gwx3_2
__WXML_GLOBAL__.ops_cached.$gwx3_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_2);return __WXML_GLOBAL__.ops_cached.$gwx3_2
}
__WXML_GLOBAL__.ops_set.$gwx3=z;
__WXML_GLOBAL__.ops_init.$gwx3=true;
var nv_require=function(){var nnm={"m_./packages/goods-list/components/ump/coupon/description/index.wxml:util":np_6,"p_./packages/goods-list/@vant/weapp/dist/cell/index.wxs":np_0,"p_./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs":np_1,"p_./packages/goods-list/@vant/weapp/dist/field/index.wxs":np_2,"p_./packages/goods-list/@vant/weapp/dist/sticky/index.wxs":np_3,"p_./packages/goods-list/@vant/weapp/dist/tabs/index.wxs":np_4,"p_./packages/goods-list/@vant/weapp/dist/tag/index.wxs":np_5,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/cell/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/cell/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_displayTitle(nv_item){if (nv_item.nv_title){return(nv_item.nv_title)};var nv_match = nv_item.nv_options.nv_filter((function (nv_option){return(nv_option.nv_value === nv_item.nv_value)}));var nv_displayTitle = nv_match.nv_length ? nv_match[(0)].nv_text:'';return(nv_displayTitle)};nv_module.nv_exports = ({nv_displayTitle:nv_displayTitle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/field/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/field/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/field/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/field/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_inputStyle(nv_autosize){if (nv_autosize && nv_autosize.nv_constructor === 'Object'){return(nv_style(({'nv_min-height':nv_addUnit(nv_autosize.nv_minHeight),'nv_max-height':nv_addUnit(nv_autosize.nv_maxHeight),})))};return('')};nv_module.nv_exports = ({nv_inputStyle:nv_inputStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/field/input.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/field/input.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/field/input.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/field/textarea.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/field/textarea.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/field/textarea.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/field/textarea.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/field/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/field/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/field/textarea.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/info/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/info/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/info/index.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/search/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/search/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/search/index.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/sticky/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/sticky/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_wrapStyle(nv_data){return(nv_style(({nv_transform:nv_data.nv_transform ? 'translate3d(0, ' + nv_data.nv_transform + 'px, 0)':'',nv_top:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_offsetTop):'','nv_z-index':nv_data.nv_zIndex,})))};function nv_containerStyle(nv_data){return(nv_style(({nv_height:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_height):'','nv_z-index':nv_data.nv_zIndex,})))};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/tab/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/tab/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tab/index.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/tabs/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/tabs/index.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_utils = nv_require("p_./@vant/weapp/dist/wxs/utils.wxs")();var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_tabClass(nv_active,nv_ellipsis){var nv_classes = ['tab-class'];if (nv_active){nv_classes.nv_push('tab-active-class')};if (nv_ellipsis){nv_classes.nv_push('van-ellipsis')};return(nv_classes.nv_join(' '))};function nv_tabStyle(nv_data){var nv_titleColor = nv_data.nv_active ? nv_data.nv_titleActiveColor:nv_data.nv_titleInactiveColor;var nv_ellipsis = nv_data.nv_scrollable && nv_data.nv_ellipsis;if (nv_data.nv_type === 'card'){return(nv_style(({'nv_border-color':nv_data.nv_color,'nv_background-color':!nv_data.nv_disabled && nv_data.nv_active ? nv_data.nv_color:null,nv_color:nv_titleColor || (!nv_data.nv_disabled && !nv_data.nv_active ? nv_data.nv_color:null),'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};return(nv_style(({nv_color:nv_titleColor,'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};function nv_navStyle(nv_color,nv_type){return(nv_style(({'nv_border-color':nv_type === 'card' && nv_color ? nv_color:null,})))};function nv_trackStyle(nv_data){if (!nv_data.nv_animated){return('')};return(nv_style(({nv_left:-100 * nv_data.nv_currentIndex + '%','nv_transition-duration':nv_data.nv_duration + 's','nv_-webkit-transition-duration':nv_data.nv_duration + 's',})))};function nv_lineStyle(nv_data){return(nv_style(({nv_width:nv_utils.nv_addUnit(nv_data.nv_lineWidth),nv_opacity:nv_data.nv_inited ? 1:0,nv_transform:'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_-webkit-transform':'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_background-color':nv_data.nv_color,nv_height:nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_border-radius':nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,'nv_-webkit-transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,})))};nv_module.nv_exports = ({nv_tabClass:nv_tabClass,nv_tabStyle:nv_tabStyle,nv_trackStyle:nv_trackStyle,nv_lineStyle:nv_lineStyle,nv_navStyle:nv_navStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/tag/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/tag/index.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/components/ump/coupon/description/index.wxml']={};
f_['./packages/goods-list/components/ump/coupon/description/index.wxml']['util'] =nv_require("m_./packages/goods-list/components/ump/coupon/description/index.wxml:util");
function np_6(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_padZero = (function (nv_num,nv_targetLength){nv_targetLength=undefined===nv_targetLength?2:nv_targetLength;var nv_str = nv_num + '';while(nv_str.nv_length < nv_targetLength){nv_str = '0' + nv_str};return(nv_str)});return nv_module.nv_exports;}

var x=['./packages/goods-list/@vant/weapp/dist/field/input.wxml','./packages/goods-list/@vant/weapp/dist/field/textarea.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx3_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/field/input.wxml'] = [$gwx3, './packages/goods-list/@vant/weapp/dist/field/input.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/field/input.wxml'] = $gwx3( './packages/goods-list/@vant/weapp/dist/field/input.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/field/textarea.wxml'] = [$gwx3, './packages/goods-list/@vant/weapp/dist/field/textarea.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/field/textarea.wxml'] = $gwx3( './packages/goods-list/@vant/weapp/dist/field/textarea.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("packages/goods-list/c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.ids=[24],exports.modules={"24XY":function(e,t){e.exports={d:"cpsConfigKey;2;kdtId;2;shopMetaInfo;2;shopBaseInfo;2;shopBlockInfo;2;showTab;2;navBarTitle;2;canShowNavBar;2;listQuery;2;totalAlias;2;showShareFloating;2;filters;2;themeClass;2;goodsOpt;2;uuid;2;goods_detail;2;listType;2;searchText;2;slg;2;pageBgColor;2;themeTagObj;2;themeCSS;4;themeTag;4",e:"featureSku:show",w:"SearchResultTop;SearchResultBottom;EmptyBlock",wc:"FilterBar;DcGoods;ShopPopManager;ShopBlock;featureSku",p:"handleItemClick;showcaseHandleGoodsBuy;handleFilterChange;handleChangeLayoutType;handleItemImageLoaded",li:"beforePageCreate;beforePageMount;onPageShow;onPullDownRefresh;onReachBottom;onShareAppMessage;onPageScroll"}},"3RKa":function(e,t){e.exports={d:"cpsConfigKey;2;kdtId;2;shopMetaInfo;2;shopBaseInfo;2;shopBlockInfo;2;showTab;2;navBarTitle;2;canShowNavBar;2;listQuery;2;totalAlias;2;filters;2;themeClass;2;goodsOpt;2;uuid;2;pageBgColor;2;themeTagObj;2;stickyHeight;2;featureComponents;0;themeCSS;4;themeTag;4;themeColors;4",e:"featureSku:show",w:"GoodsListTagPageSetup",wc:"CpsRecommendGoods;SearchBar;FilterBar;ShareTab;DcGoods;ShopStatus;ShopTopBar;ShopBlock;featureSku;ShowcaseContainer",p:"handleItemClick;showcaseHandleGoodsBuy;handleFilterChange;handleItemImageLoaded;handleChangeLayoutType",li:"beforePageCreate;onPageShow;beforePageMount;onPullDownRefresh;onShareAppMessage;onReachBottom;onPageScroll"}},"4U5+":function(e,t,a){a.d(t,"a",function(){return o});var o={tagTextColor:"#ee0a24",tagBgColor:"#ffe2e6"}},5681:function(e,t){e.exports={d:"showTab;6;navBarTitle;6;canShowNavBar;6;listQuery;6;totalAlias;6",w:"ShareTabMain",li:""}},"73P+":function(e,t,a){a.d(t,"b",function(){return l}),a.d(t,"a",function(){return c});var o=a("Fcif"),s=a("OK7I"),i=a.n(s),r=a("w2Y9"),n=a.n(r);i()(8);function l(e){return e.map(e=>{var t={alias:e.alias,type:"card",layout:"vertical",theme:"theme",corner:"circle",align:"left",imgOpt:{corner:"circle",src:e.imageUrl},priceOpt:{price:e.price,tagGap:2},useTagsSlot:!0};return Object(o.a)({},e,{card:t})})}function c(e){var{list:t=[],curLength:a=0,bannerOpt:s,recommendName:i}=e;return t.map((e,t)=>{var r=function(e){var{loggerSpm:t,componentIndex:a,index:o,pageRandomNumber:s}=e;return t+"~recService."+(a+1)+"~"+o+"~"+s}(Object(o.a)({index:a+t+1},s)),{itemType:l,algs:c}=e,d={item_id:e.id,item_type:l||"goods",banner_id:r,alg:c,g_kdt_id:e.kdtId,recommend_name:i},h=n.a.add(e.url,{banner_id:r,alg:c});return Object(o.a)({},e,{type:l,bannerId:r,isExtra:"goods"!==l,url:h,loggerParams:d,originPrice:e.origin})})}},"9nSG":function(e,t){e.exports={d:"filters;6;themeClass;6;goodsOpt;6",w:"FilterBarMain",wc:"ThemeIcon",pi:"handleFilterChange;handleChangeLayoutType",li:""}},BIHN:function(e,t,a){var o=a("Fcif"),s=(a("uky+"),a("esrA")),i="@wsc-shop/search-result-page-setup",r="@wsc-tee-salesman/salesman-cube-block",n="@wsc-tee-statcenter/goods-showcase-block",l="@wsc-tee-decorate/feature-user-authorize-popup",c=Object(s.a)({a:{p:[{r:["/packages/goods-list/search-result/index"],c:[{t:"c",c:[{t:"m",c:[{moduleId:"b32-1",name:"SearchResultTop"}]},{t:"m",c:[{moduleId:"b32-1",name:"EmptyBlock"}]},{t:"m",c:[{moduleId:"b32-1",name:"SearchResultBottom"},"b32-6","b32-7","b32-0","b32-9","b32-10"]},{t:"m",c:[{moduleId:"b32-11",name:"ShareFloatingMain"}]}]}],m:["b32-2","b32-3","b32-4","b32-5","b32-8","b32-12"]}]},m:[["b32-0","@ext-tee-wsc-decorate/page-style",null,{stage:"pre"}],["b32-1",i,{w:{FilterBar:["b32-4","FilterBarMain"],DcGoods:["b32-5","DcGoodsMain"],featureSku:["b32-8","Main"]}}],["b32-2","@wsc-shop/share-tab",{d:{showTab:"b32-1",navBarTitle:"b32-1",canShowNavBar:"b32-1",listQuery:"b32-1",totalAlias:"b32-1"}},{properties:{shareFrom:4}}],["b32-3","@wsc-shop/search-bar",null],["b32-4","@wsc-shop/filter-bar",{d:{filters:"b32-1",themeClass:"b32-1"},p:{handleFilterChange:[["b32-1"]],handleChangeLayoutType:[["b32-1"]]}}],["b32-5","@wsc-shop/dc-goods",{d:{goodsOpt:"b32-1",uuid:"b32-1"},p:{handleItemClick:[["b32-1"]],showcaseHandleGoodsBuy:[["b32-1"]],handleChangeLayoutType:[["b32-1"]]}},{properties:{pageType:"SERACH_RANTA_CONFIG"}}],["b32-6",r,{d:{shopBaseInfo:"b32-1"}},{properties:{needBindRelation:!1,showGoodsDetail:!1}}],["b32-7",n,null],["b32-8","@ext-tee-wsc-goods/biz-sku-manage",{e:{"sku:show":[["b32-1","featureSku:show"]]}},{properties:{cloudExcluded:!0}}],["b32-9",l,null],["b32-10","@wsc-tee-decorate/jump-link",null],["b32-11","@wsc-shop/share-floating",null],["b32-12","@wsc-tee-decorate/dc-goods-tee",null]],e:[["@ext-tee-wsc-decorate/page-style",a("8v1J")],[i,a("24XY"),{framework:"weapp"}],["@wsc-shop/share-tab",a("5681"),{framework:"weapp"}],["@wsc-shop/search-bar",a("yiu3"),{framework:"weapp"}],["@wsc-shop/filter-bar",a("9nSG"),{framework:"weapp"}],["@wsc-shop/dc-goods",a("GV+9"),{framework:"weapp"}],[r,a("beL+")],[n,a("jURq")],["@ext-tee-wsc-goods/biz-sku-manage",a("O8mO")],[l,a("czXk")],["@wsc-tee-decorate/jump-link",a("OgbJ")],["@wsc-shop/share-floating",a("zNNd"),{framework:"weapp"}],["@wsc-tee-decorate/dc-goods-tee",a("U8nN")]],f:"weapp"}),d=a("9ZMt"),h=a("rLrQ"),g=a("DXKY"),p=a("VmHG"),u=a("hHpg"),m=a("vf+9"),f=a("HmQ/"),b=a("AqAW"),w=a("Mqpn"),y=a("cH+H"),S=a("TioH"),O=a("hTAu"),v={type:!1},T=a("R18q"),_=a("yUw6"),k=a("QFAZ"),I=a("oNZJ"),x=a("jHjV"),C=getApp(),P=1,L=0,B=null,j=a("iMae"),A=a("d9dF"),G=a("N49k"),M=a("ORrb"),R=a("NV8i"),N=a("C7Yh"),D=a("ygrD"),E=a("qwv7"),F=a("/pw/"),U=a("dHkL"),H={config:c,builtinBundle:{"@ext-tee-wsc-decorate/page-style":h.a,"@wsc-shop/search-result-page-setup":class{constructor(e){var{ctx:t}=e;this.store=Object(p.a)({state:()=>({page:1,themeClass:C.themeClass,loading:!1,needLoadMore:!1,exhibitionTag:!1,inputValue:"",keyword:"",type:"",focused:!1,isLimitSold:!1,limitSoldNum:0,filters:[{title:"综合",value:""},{title:"上新",value:"createdTime"}],orderBy:"",order:"",isEmpty:!1,hotSearchKeys:[],isShowProducts:!0,searchHistory:[],readyFocused:!1,fetchListByHotSearch:!0,isSupportGoodsRecommend:!1,recommendHasData:!0,showRecommend:!1,layoutConfig:{textStyleType:2,borderRadiusType:2,showCornerMark:!1},shareImgUrl:"",uuid:"",slgStatus:!0,slg:"",hot:"",salesman:{},goodsOpt:I.k,design:[],showShareFloating:!1,listQuery:{},totalAlias:[],__query__:"",route:""}),actions:{setVal(e){Object.entries(e).forEach(e=>{var[t,a]=e;Object(x.a)(this,t,a)})},fetchProductList(){var{order:e,loading:t,fetchListByHotSearch:a,hotSearchKeys:s,type:i,orderBy:r,exhibitionTag:n}=this,{page:l,keyword:c}=this;if(!t){a&&!c&&s.length&&(c=s[0],this.setVal({keyword:c,inputValue:c,fetchListByHotSearch:!1})),wx.showToast({title:"加载中",icon:"loading"}),this.setVal({loading:!0,"goodsOpt.loading":!0,isEmpty:!1});var d=Object(_.b)({exhibitionTag:n,type:i,keyword:c,extra:e?{order:e}:{}});C.request({path:"/wscshop/showcase/goods_search/goods.json",method:"GET",query:Object(o.a)({},d,{page:l,order_by:r}),cacheConfig:{forceUpdate:!1,expire:60}}).then(e=>{var t,a,s=1===l?[]:this.goodsOpt.items,i=e.map(e=>e.alias),n=1!==l||(e||[]).length>=20,{isLimitSold:h,limitSoldNum:g}=this,{page:p,needLoadMore:u,isEmpty:m,list:f}=Object(k.a)(e,{page:l,pageSize:d.page_size,isLimitSold:h,limitSoldNum:g,currentList:s,spmType:"search",pageType:"search",layout:3,isUmpInfoShow:!1,needFormatPrice:!1,soldOutGoodsImg:this.soldOutGoodsImg}),b=this.totalAlias.concat(i),w=(null==(t=f[0])||null==(a=t.extraInfo)?void 0:a.slg)||"0",y=m||!u;B.triggerLogger(w,"search"),B.getSalesmanCard(f),wx.hideToast();var S=s.concat(f);this.setVal({loading:!1,isShowProducts:!0,needLoadMore:u,isEmpty:m,page:p,"goodsOpt.loading":!1,showRecommend:y,slg:w,showShareFloating:n,listQuery:Object(o.a)({},d,{page:l,order_by:r}),totalAlias:b,"goodsOpt.items":S}),C.logger.log({et:"callback",ei:"search_callback",en:"搜索反馈",params:{status:e.length>0?P:L,words:c,goods_id:e.map(e=>{var t;return null==e||null==(t=e.actionOpt)?void 0:t.id})}}),B.setGoodsViewLog(f,"search")}).catch(e=>{wx.hideToast(),this.slgStatus&&b.a.trigger("goodsTag:loaded",{slg:"0"}),this.setVal({loading:!1,"goodsOpt.loading":!1,isShowProducts:!0,showRecommend:!0,slgStatus:!1}),Object(u.a)(e.msg||"没有找到商品哦～")})}},handleItemClick(e){B.handleItemClick(e)},showcaseHandleGoodsBuy(e){B.showcaseHandleGoodsBuy(e)},handleFilterChange(e){B.handleFilterChange(e)},handleItemImageLoaded(e){var t;void 0===e&&(e={});var a,{index:o,parentIndex:s}=null==(t=e.detail)?void 0:t.payload;0===o&&0===s&&(null==(a=T.a.mark)||null==a.log||a.log({tag:"search-result",scene:["route"]}))},handleRootTap(e){B.handleRootTap(e)},setGoodsViewLog(e,t){B.setGoodsViewLog(e,t)}}}),t.store=this.store,B=this,this.ctx=t,Object.assign(this,Object(p.d)(this,["themeClass","needLoadMore","keyword","filters","searchHistory","readyFocused","shareImgUrl","uuid","slgStatus","slg","salesman","goodsOpt","listQuery","totalAlias","listType","hot","__query__","route"],{setSelf:!0}),Object(p.b)(this,["setVal","fetchProductList","handleItemImageLoaded"]),m.a,w.a,y.a,f.a,S.a),this.ctx.data.shopBlockInfo={showServiceDue:!1,showStoreSwitch:!1,showShopStatus:!1,switchPageOptions:{},buyerAddress:"",isRetailShelf:!1,navigationbarConfigData:{}},this.store.watch("searchText",e=>{this.ctx.data.searchText=e}),this.store.watch("slg",e=>{this.ctx.data.slg=e}),this.ctx.watch("themeTag",e=>{this.ctx.data.themeTagObj=e}),this.store.watch("showShareFloating",e=>{this.ctx.data.showShareFloating=e})}beforePageCreate(){this.commonBeforePageCreate({slData:{sst:9}})}beforePageMount(e){this.filterBarOnLoad(),this.skuOnLoad(),this.commonOnLoad(),this.setVal({exhibitionTag:v.type,__query__:e.query,route:e.route}),C.checkReLaunchShopSelect(),e.query.q?(this.setVal({keyword:decodeURIComponent(e.query.q),inputValue:decodeURIComponent(e.query.q),isShowProducts:!0,type:e.query.type,hot:e.query.hot}),this.fetchProductList()):this.setVal({readyFocused:!0,isShowProducts:!1});try{if(e.query.hot){var t=JSON.parse(decodeURIComponent(e.query.hot));this.setVal({hotSearchKeys:t})}}catch(e){}var a=wx.getStorageSync("search-history");a&&this.setVal({searchHistory:a}),this.getUUid(),this.fetchGoodsRecommend(),this.readyFocused&&this.setVal({focused:!0})}onPageShow(){this.commondOnShow()}onPageHide(){this.commonOnHide()}pageDestroyed(){this.commonOnUnload()}onReachBottom(){this.needLoadMore?this.fetchProductList():g.a.trigger("float-share:show"+Object(O.a)(this))}fetchGoodsRecommend(){C.request({path:"/wscshop/showcase/goods_search/recommend.json"}).then(e=>{var{goods_recommend_search_result:t="0"}=e;1==+t&&this.setVal({isSupportGoodsRecommend:!0})})}onPageScroll(e){e.scrollTop<=0||g.a.trigger("onPageScroll"+Object(O.a)(this),e)}onShareAppMessage(e){var{keyword:t,hot:a}=this,o={path:"/packages/goods-list/search-result/index?q="+t+"&hot="+a};return this.shareImgUrl&&(o.imageUrl=this.shareImgUrl),this.getShareData(o,{extra:e})}},"@wsc-shop/share-tab":j.a,"@wsc-shop/search-bar":A.a,"@wsc-shop/filter-bar":G.a,"@wsc-shop/dc-goods":M.a,"@wsc-tee-salesman/salesman-cube-block":R.a,"@wsc-tee-statcenter/goods-showcase-block":N.a,"@ext-tee-wsc-goods/biz-sku-manage":D.a,"@wsc-tee-decorate/feature-user-authorize-popup":E.a,"@wsc-tee-decorate/jump-link":F.a,"@wsc-shop/share-floating":class{constructor(e){var{ctx:t}=e;this.ctx=t}},"@wsc-tee-decorate/dc-goods-tee":U.a}},V=d.default.getGlobal("ranta-app-runtime"),q=V.getPageOptions({rantaOptions:Object(o.a)({page:"/packages/goods-list/search-result/index"},H),pageRuntimeName:"MogsuDxDqVfI",frameworkAppRuntime:V,tee:d.default,usedLifecycles:["beforePageMount","beforePageCreate","onPageShow","onPullDownRefresh","onReachBottom","onShareAppMessage","onPageScroll"]});d.default.page({mixins:[q,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},Ba3d:function(e,t,a){a.d(t,"a",function(){return s});var o=a("US/N");function s(e){return Object(o.default)({method:"GET",path:"/wscstatcenter/recommend/getRecommendResultData.json",data:{params:JSON.stringify(e)},errorMsg:"获取推荐商品错误",withCredentials:!0})}},C7Yh:function(e,t,a){a.d(t,"a",function(){return i});var o=a("P1Ym"),s=a.n(o);class i{constructor(e){this.ctx=e.ctx}}i.widgets={GoodsShowcase:s()}},E69o:function(e,t,a){},EpCc:function(e,t,a){},EzHl:function(e,t,a){var o=a("Fcif"),s=(a("SZc0"),a("esrA")),i="@wsc-shop/goods-list-all-page-setup",r="@wsc-tee-salesman/salesman-cube-block",n="@wsc-tee-statcenter/goods-showcase-block",l="@ext-tee-wsc-im/im-message-contact",c="@wsc-tee-decorate/feature-user-authorize-popup",d=Object(s.a)({a:{p:[{r:["/packages/goods-list/all/index"],c:[{t:"c",c:[{t:"m",c:[{moduleId:"b9-1",name:"GoodsListAllPageSetup"},"b9-10","b9-0","b9-13"]}]},{t:"c",c:[{t:"m",c:["b9-6","b9-7","b9-8","b9-12","b9-9"]}]}],m:["b9-2","b9-3","b9-4","b9-5","b9-11","b9-14"]}]},m:[["b9-0","@ext-tee-wsc-decorate/page-style",null,{stage:"pre"}],["b9-1",i,{w:{SearchBar:["b9-3","SearchBarMain"],FilterBar:["b9-4","FilterBarMain"],ShareTab:["b9-2","ShareTabMain"],DcGoods:["b9-5","DcGoodsMain"]}}],["b9-2","@wsc-shop/share-tab",{d:{showTab:"b9-1",navBarTitle:"b9-1",canShowNavBar:"b9-1",listQuery:"b9-1",totalAlias:"b9-1"}},{properties:{shareFrom:4}}],["b9-3","@wsc-shop/search-bar",null],["b9-4","@wsc-shop/filter-bar",{d:{filters:"b9-1",themeClass:"b9-1"},p:{handleFilterChange:[["b9-1"]],handleChangeLayoutType:[["b9-1"]]}}],["b9-5","@wsc-shop/dc-goods",{d:{goodsOpt:"b9-1",uuid:"b9-1"},p:{handleItemClick:[["b9-1"]],showcaseHandleGoodsBuy:[["b9-1"]],handleChangeLayoutType:[["b9-1"]]}},{properties:{pageType:"ALL_GOODS_CONFIG"}}],["b9-6","@wsc-tee-decorate/floating-nav",{w:{FloatingNavBg:"b9-6"}}],["b9-7",r,{d:{shopBaseInfo:"b9-1"}},{properties:{needBindRelation:!1,showGoodsDetail:!1}}],["b9-8",n,null],["b9-9","@ext-tee-wsc-goods/biz-sku-manage",{d:{themeVars:"b9-1"},e:{"sku:show":[["b9-1","featureSku:show"]]}},{properties:{cloudExcluded:!0}}],["b9-10","@wsc-tee-shop/footer",null],["b9-11",l,null],["b9-12",c,null],["b9-13","@wsc-tee-decorate/jump-link",null],["b9-14","@wsc-tee-decorate/dc-goods-tee",null]],e:[["@ext-tee-wsc-decorate/page-style",a("8v1J")],[i,a("jTuQ"),{framework:"weapp"}],["@wsc-shop/share-tab",a("5681"),{framework:"weapp"}],["@wsc-shop/search-bar",a("yiu3"),{framework:"weapp"}],["@wsc-shop/filter-bar",a("9nSG"),{framework:"weapp"}],["@wsc-shop/dc-goods",a("GV+9"),{framework:"weapp"}],["@wsc-tee-decorate/floating-nav",a("oimI")],[r,a("beL+")],[n,a("jURq")],["@ext-tee-wsc-goods/biz-sku-manage",a("O8mO")],["@wsc-tee-shop/footer",a("+zL3")],[l,a("7xhV")],[c,a("czXk")],["@wsc-tee-decorate/jump-link",a("OgbJ")],["@wsc-tee-decorate/dc-goods-tee",a("U8nN")]],f:"weapp"}),h=a("9ZMt"),g=a("rLrQ"),p=a("DXKY"),u=a("VmHG"),m=a("hHpg"),f=a("vf+9"),b=a("HmQ/"),w=a("Mqpn"),y=a("TioH"),S=a("cH+H"),O=a("z1RG"),v=a("hTAu"),T=a("R18q"),_=a("yUw6"),k=a("QFAZ"),I=a("oNZJ"),x=a("jHjV"),C=a("w2Y9"),P=a.n(C),L=getApp(),B=null,j=a("iMae"),A=a("d9dF"),G=a("N49k"),M=a("ORrb"),R=a("WlwD"),N=a("NV8i"),D=a("C7Yh"),E=a("ygrD"),F=a("qnge"),U=a("2Pst"),H=a("qwv7"),V=a("/pw/"),q=a("dHkL"),z={config:d,builtinBundle:{"@ext-tee-wsc-decorate/page-style":g.a,"@wsc-shop/goods-list-all-page-setup":class{constructor(e){var{ctx:t}=e;this.store=Object(u.a)({state:()=>({page:1,themeClass:L.themeClass,loading:!1,needLoadMore:!0,isEmpty:!0,searchConfig:{border_style_color:"#fff",border_style_height:40,border_style_method:"0",color:"#f9f9f9",hot_search_keys:[],hot_search_keys_new:[],position_show_method:"1",position_type:"0",show_search_component:"1",text_align_method:"0",text_color:"#999",type:"search",z_index:121},featureSkuData:null,order:"",orderBy:"algPVD30",listQuery:{},filterBarFixed:!1,filterBarFixedTop:0,filters:[{title:"综合",value:"algPVD30"},{title:"上新",value:"createdTime"}],isLimitSold:!1,limitSoldNum:0,salesman:{},shareImgUrl:"",uuid:"",slgStatus:!0,goodsOpt:I.b,showTab:!1,navBarTitle:"",canShowNavBar:!1,totalAlias:[],id:"",__query__:"",route:""}),actions:{setVal(e){Object.entries(e).forEach(e=>{var[t,a]=e;Object(x.a)(this,t,a)})},fetchProductList(){var{loading:e,orderBy:t,order:a,page:s}=this;if(!e){wx.showToast({title:"加载中",icon:"loading"}),this.setVal({loading:!0,"goodsOpt.loading":!0});var i=Object(_.a)({extra:Object(o.a)({page:s,order_by:t},a?{order:a}:{})});return L.request({path:"/wscshop/weapp/goods/all-goods.json",query:i,method:"GET",cacheConfig:{forceUpdate:!1,expire:60}}).then(e=>{var t,a,{showUmpAmbience:r,list:n}=e,l=1==+s?[]:this.goodsOpt.items,c=n.map(e=>e.alias),d=this.totalAlias.concat(c),h=d.length>=20,{isLimitSold:g,limitSoldNum:p}=this,{listData:u,page:m,needLoadMore:f,isEmpty:b,list:w}=Object(k.a)(n,{page:s,pageSize:i.pageSize,isLimitSold:g,limitSoldNum:p,currentList:l,spmType:"ag",pageType:"goods",layout:1,isUmpInfoShow:!!+r,soldOutGoodsImg:this.soldOutGoodsImg}),y=this.goodsOpt.items||[];y=u["goodsOpt.items"]?[...u["goodsOpt.items"]]:y.concat(Object.values(u)),this.setVal(Object(o.a)({page:m,needLoadMore:f,isEmpty:b,loading:!1,"goodsOpt.loading":!1,"goodsOpt.itemCardOpt.type":"two"===this.goodsOpt.layoutOpt.type?I.m[+r]:"list",showTab:h,totalAlias:d,canShowNavBar:!0,listQuery:i},u,{"goodsOpt.items":y})),setTimeout(()=>{T.a.markRendered("fs")},0),B.triggerLogger((null==(t=w[0])||null==(a=t.extraInfo)?void 0:a.slg)||"0","ag"),B.getSalesmanCard(w),B.setGoodsViewLog(w,"allpro")}).catch(e=>{this.setVal({loading:!1,"goodsOpt.loading":!1}),Object(m.a)((null==e?void 0:e.msg)||"没有找到商品哦～"),B.triggerLogger("0","ag")}).finally(()=>{setTimeout(()=>{wx.hideToast()},500)})}},handleItemClick(e){B.handleItemClick(e)},showcaseHandleGoodsBuy(e){B.showcaseHandleGoodsBuy(e)},handleFilterChange(e){B.handleFilterChange(e)},handleItemImageLoaded(e){void 0===e&&(e={}),L.logger.log({et:"view",ei:"view_list_goods",en:"列表商品曝光"});var t,{index:a,parentIndex:o}=(e.detail||{}).payload;0===a&&0===o&&(null==(t=T.a.mark)||null==t.log||t.log({tag:"goods-list",scene:["route"]}))},handleRootTap(e){B.handleRootTap(e)}}}),t.store=this.store,B=this,this.ctx=t,Object.assign(this,Object(u.d)(this,["themeClass","loading","needLoadMore","filters","shareImgUrl","uuid","slgStatus","goodsOpt","showTab","listQuery","navBarTitle","canShowNavBar","totalAlias","__query__","route","id"],{setSelf:!0}),Object(u.b)(this,["setVal","fetchProductList","handleItemImageLoaded"]),f.a,w.a,S.a,b.a,y.a),this.ctx.data.themeVars="padding-bottom: constant(env(safe-area-inset-bottom) + 50px);z-index: 141;",this.ctx.data.shopBlockInfo={showServiceDue:!1,showStoreSwitch:!1,showShopStatus:!1,switchPageOptions:{},buyerAddress:"",isRetailShelf:!1,navigationbarConfigData:{}},this.store.watch("showTab",e=>{this.ctx.data.showTab=e}),this.ctx.watch("themeTag",e=>{this.ctx.data.themeTagObj=e})}beforePageCreate(){this.commonBeforePageCreate({slData:{sst:7}})}beforePageMount(e){L.checkReLaunchShopSelect(),this.showLoading();var t=this.ctx.env.getQuery(),a={redirectUrl:P.a.add(this.ctx.env.route,t),logTag:"goods-list-all"},[o]=this.ctx.process.invoke("autoEnterShop",t,a);o.then(()=>{this.setVal({id:L.getKdtId(),__query__:e.query,route:e.route}),B.getUUid(),this.filterBarOnLoad(),this.skuOnLoad(),this.fetchProductList(),this.commonOnLoad()})}onPageShow(){this.filterBarSticky(),this.commondOnShow()}onPageHide(){this.commonOnHide()}pageDestroyed(){this.commonOnUnload()}onReachBottom(){var{needLoadMore:e,loading:t}=this;e||p.a.trigger("float-share:show"+Object(v.a)(this)),(e||t)&&this.fetchProductList()}onPageScroll(e){e.scrollTop<=0||p.a.trigger("onPageScroll"+Object(v.a)(this),e)}filterBarSticky(){O.a.releaseStickyControl(),O.a.setStickyControlCheckItem("searchTop",121),O.a.setStickyControlSubscribe(this.handelScrollTop,this,"FilterBar")}handelScrollTop(e){var{type:t,stickyTop:a=0}=e;"stickyTop"===t&&this.setVal({filterBarFixedTop:a})}handleTabScroll(e){var{isFixed:t}=e.detail;t&&(O.a.checkStickyControlItem("FilterBar")||(t=!1)),O.a.setStickyControlItem("FilterBar",42,t);var{positionTop:a=0}=O.a.getStickyControlItem("FilterBar")||{};this.setVal({filterBarFixedTop:a,filterBarFixed:t})}showLoading(){wx.showToast({title:"加载中",icon:"loading"})}onShareAppMessage(e){var t={path:"/packages/goods-list/all/index",title:"全部商品"};return this.shareImgUrl&&(t.imageUrl=this.shareImgUrl),this.getShareData(t,{extra:e})}},"@wsc-shop/share-tab":j.a,"@wsc-shop/search-bar":A.a,"@wsc-shop/filter-bar":G.a,"@wsc-shop/dc-goods":M.a,"@wsc-tee-decorate/floating-nav":R.a,"@wsc-tee-salesman/salesman-cube-block":N.a,"@wsc-tee-statcenter/goods-showcase-block":D.a,"@ext-tee-wsc-goods/biz-sku-manage":E.a,"@wsc-tee-shop/footer":F.a,"@ext-tee-wsc-im/im-message-contact":U.a,"@wsc-tee-decorate/feature-user-authorize-popup":H.a,"@wsc-tee-decorate/jump-link":V.a,"@wsc-tee-decorate/dc-goods-tee":q.a}},Q=h.default.getGlobal("ranta-app-runtime"),W=Q.getPageOptions({rantaOptions:Object(o.a)({page:"/packages/goods-list/all/index"},z),pageRuntimeName:"MogsuDxDqVfI",frameworkAppRuntime:Q,tee:h.default,usedLifecycles:["onPullDownRefresh","onPageScroll","beforePageMount","beforePageCreate","onPageShow","onReachBottom","onShareAppMessage"]});h.default.page({mixins:[W,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},"GV+9":function(e,t){e.exports={d:"goodsOpt;6;uuid;6",w:"DcGoodsMain",pi:"handleItemClick;showcaseHandleGoodsBuy;handleChangeLayoutType;handleItemImageLoaded",cc:"GoodsTee",li:""}},HPig:function(e,t,a){},"HmQ/":function(e,t,a){var o=getApp();t.a={getSalesmanCard(e){if(e.length>0&&!this.shareImgUrl&&e.some(e=>e.salesmanRebatePrice||e.salesmanRebateMaxPrice)){var t=e.map(e=>e.imgOpt.src).slice(0,2);o.request({path:"/wscgoodslist/weapp-poster/salesman-card.json",method:"POST",data:{imgList:t}}).then(e=>{this.setVal({shareImgUrl:e.value})})}}}},JDRw:function(e,t,a){a.d(t,"d",function(){return o}),a.d(t,"c",function(){return s}),a.d(t,"a",function(){return i}),a.d(t,"b",function(){return r}),a.d(t,"e",function(){return n}),a.d(t,"f",function(){return l});var o="/wscstatcenter/recommend-showcase-page",s=[{title:"店铺热榜",iconUrl:"https://b.yzcdn.cn/public_files/49c98c9a4b9ee7070cda50774423b65e.png",backgroundImage:"https://b.yzcdn.cn/public_files/9fdadc51e3c57aa73cb2a4d35c5f687b.png",showCornerMark:!0,pathSuffix:"ranking",bizName:"g~hotGoods"},{title:"为你推荐",iconUrl:"https://b.yzcdn.cn/public_files/991bcb683a19c3cdb26fe11fbc5c3c79.png",showCornerMark:!1,pathSuffix:"recommend",bizName:"g~mayLike"},{title:"历史足迹",iconUrl:"https://b.yzcdn.cn/public_files/4a96aeb556b1b55dd5341b35db8df464.png",showCornerMark:!1,pathSuffix:"footmark",bizName:"g~history"}],i={"g~hotGoods":"GoodsShowcaseRanking","g~mayLike":"GoodsShowcaseRecommend","g~history":"GoodsShowcaseFootmark"},r=[1,8,9,3],n={1:[/^\/packages\/home\/dashboard/,/^\/packages\/tee-home|ext-home\/dashboard/],3:[/^\/packages\/home\/feature/,/^\/packages\/tee-home|ext-home\/feature/,/^\/packages\/home\/tab/,/^\/packages\/ext-home\/tab\/(one|two|three)/],8:[/^\/packages\/goods(:?-v\d+)?\//,/^pages\/goods\/detail/],9:[/^\/packages\/shop\/goods\/all/,/^\/packages\/shop\/goods\/group/,/^\/packages\/shop\/goods\/tag-list\/index/]},l={1:[/\/(v2|wscshop)\/(showcase\/)?(homepage|home)/],3:[/\/(v2|wscshop)\/(showcase\/)?feature(?!\/goods\/all)/],8:[/\/(v2|wscshop)\/(showcase\/)?(goods|seckill)(\/adv)?/,/\/wscgoods\/(detail|seckill)/,/\/pay\/wscgoods_order/],9:[/\/wscshop\/(tag|allgoods)/,/\/v2\/(showcase\/)?(tag|allgoods)/,/\/feature\/goods\/all/,/\/wscshop\/showcase\/tag/]}},L2rW:function(e,t,a){var o=a("Fcif"),s=(a("onYG"),a("esrA")),i="@wsc-tee-decorate/showcase-container",r="@wsc-shop/goods-list-tag-page-setup",n="@wsc-tee-statcenter/cps-recommend-goods",l="@wsc-tee-salesman/salesman-cube-block",c="@wsc-tee-statcenter/goods-showcase-block",d="@ext-tee-wsc-im/im-message-contact",h="@wsc-tee-decorate/feature-user-authorize-popup",g=Object(s.a)({a:{p:[{r:["/packages/goods-list/tag/index"],c:[{t:"c",c:[{t:"m",c:[{moduleId:"b10-2",name:"GoodsListTagPageSetup"},"b10-11","b10-9","b10-10","b10-12","b10-0","b10-15","b10-16"]}]}],m:["b10-1","b10-3","b10-4","b10-5","b10-6","b10-7","b10-8","b10-13","b10-14","b10-17"]}]},m:[["b10-0","@ext-tee-wsc-decorate/page-style",null,{stage:"pre"}],["b10-1",i,null],["b10-2",r,{w:{CpsRecommendGoods:["b10-8","Main"],SearchBar:["b10-5","SearchBarMain"],FilterBar:["b10-6","FilterBarMain"],ShareTab:["b10-3","ShareTabMain"],DcGoods:["b10-7","DcGoodsMain"],ShopBlock:["b10-4","ShopBlockMain"],featureSku:["b10-13","Main"]}}],["b10-3","@wsc-shop/share-tab",{d:{showTab:"b10-2",navBarTitle:"b10-2",canShowNavBar:"b10-2",listQuery:"b10-2",totalAlias:"b10-2"}},{properties:{shareFrom:3}}],["b10-4","@wsc-shop/shop-block",{d:{shopBlockInfo:"b10-2"}}],["b10-5","@wsc-shop/search-bar",null],["b10-6","@wsc-shop/filter-bar",{d:{filters:"b10-2",themeClass:"b10-2"},p:{handleFilterChange:[["b10-2"]]}}],["b10-7","@wsc-shop/dc-goods",{d:{goodsOpt:"b10-2",uuid:"b10-2"},p:{handleItemClick:[["b10-2"]],showcaseHandleGoodsBuy:[["b10-2"]]}},{properties:{pageType:"TAG_CONFIG"}}],["b10-8",n,null],["b10-9","@wsc-tee-decorate/floating-nav",{w:{FloatingNavBg:"b10-9"}}],["b10-10",l,{d:{shopBaseInfo:"b10-2"}},{properties:{needBindRelation:!1,showGoodsDetail:!1}}],["b10-11","@wsc-tee-shop/footer",null],["b10-12",c,null],["b10-13","@ext-tee-wsc-goods/biz-sku-manage",{e:{"sku:show":[["b10-2","featureSku:show"]]}},{properties:{cloudExcluded:!0},stage:"normal"}],["b10-14",d,null],["b10-15",h,null],["b10-16","@wsc-tee-decorate/jump-link",null],["b10-17","@wsc-tee-decorate/dc-goods-tee",null]],e:[["@ext-tee-wsc-decorate/page-style",a("8v1J")],[i,a("Y7pJ")],[r,a("3RKa"),{framework:"weapp"}],["@wsc-shop/share-tab",a("5681"),{framework:"weapp"}],["@wsc-shop/shop-block",a("w0Oi"),{framework:"weapp"}],["@wsc-shop/search-bar",a("yiu3"),{framework:"weapp"}],["@wsc-shop/filter-bar",a("9nSG"),{framework:"weapp"}],["@wsc-shop/dc-goods",a("GV+9"),{framework:"weapp"}],[n,a("NURP")],["@wsc-tee-decorate/floating-nav",a("oimI")],[l,a("beL+")],["@wsc-tee-shop/footer",a("+zL3")],[c,a("jURq")],["@ext-tee-wsc-goods/biz-sku-manage",a("O8mO")],[d,a("7xhV")],[h,a("czXk")],["@wsc-tee-decorate/jump-link",a("OgbJ")],["@wsc-tee-decorate/dc-goods-tee",a("U8nN")]],f:"weapp"}),p=a("9ZMt"),u=a("rLrQ"),m=a("xW8c"),f=a("VmHG"),b=a("DXKY"),w=a("hHpg"),y=a("f9/1"),S=a("lRMv"),O=a("AqAW"),v=a("umDW"),T=a("Sd3C"),_=a("Mqpn"),k=a("cH+H"),I=a("HmQ/"),x=a("TioH"),C=a("hTAu"),P=a("2wjL"),L=a("vf+9"),B=a("yUw6"),j=a("QFAZ"),A=a("SxGv"),G=a("oNZJ"),M=a("R18q"),R=a("jHjV"),N=getApp(),D=1,E=null,F=a("iMae"),U=a("d9dF"),H=a("N49k"),V=a("ORrb"),q=a("7ayS"),z=a("WlwD"),Q=a("NV8i"),W=a("qnge"),K=a("C7Yh"),J=a("ygrD"),Y=a("2Pst"),Z=a("qwv7"),X=a("/pw/"),$=a("dHkL"),ee={config:g,builtinBundle:{"@ext-tee-wsc-decorate/page-style":u.a,"@wsc-tee-decorate/showcase-container":m.a,"@wsc-shop/goods-list-tag-page-setup":class{constructor(e){var{ctx:t}=e;this.store=Object(f.a)({state:()=>({page:1,id:"",tagParams:{},layout:0,showUmpAmbience:!1,themeClass:N.themeClass,loading:!1,needLoadMore:!0,showSearchBar:!1,isEmpty:!1,listQuery:{},salesman:{},pageQuery:{},featureSkuData:null,order:"",orderBy:"",hasLoaded:!1,tagComponents:[],filters:[{title:"综合",value:""},{title:"上新",value:"createdTime"}],isLimitSold:!1,limitSoldNum:0,cpsConfigKey:"cps_goods_recommend_goods_group",shareImgUrl:"",activeName:"",soldOutGoodsImg:"",groupData:[],isAllGroupShow:!1,emptyList:!1,navBarHeight:0,searchConfig:{border_style_color:"#fff",border_style_height:40,border_style_method:"0",color:"#f9f9f9",hot_search_keys:[],hot_search_keys_new:[],position_show_method:"1",position_type:"1",show_search_component:"1",text_align_method:"0",text_color:"#999",type:"search",z_index:121},slgStatus:!0,goodsOpt:G.o,uuid:"",showTab:!1,navBarTitle:"",canShowNavBar:!1,totalAlias:[],stickyHeight:0,shop:N.$store.state.shop,__query__:"",route:""}),actions:{setVal(e){Object.entries(e).forEach(e=>{var[t,a]=e;Object(R.a)(this,t,a)})},fetchGroupPage(e){this.id=N.getKdtId(),wx.showToast({title:"加载中",icon:"loading"}),this.fetchAlias(e).then(e=>{this.setVal({tagAlias:e,page:1,loading:!1,needLoadMore:!0}),this.getTagBaseInfo(e)}).finally(()=>{setTimeout(()=>{wx.hideToast()},500)})},fetchAlias(e){return new Promise(t=>{N.getShopInfo().then(a=>{var{chainStoreInfo:s}=a,{isRootShop:i=!1,isMultiOnlineShop:r=!1}=s;if(r){if(i){var n=P.a.add("/"+e.route,e.query||{});Object(S.g)(Object(o.a)({},e.query||{},{redirectUrl:n})).then(a=>{a?this.getAliasPromise(e.query.alias,a).then(e=>{this.setVal({alias:e}),t(e)}):t(e.query.alias)})}else this.getAliasPromise(e.query.alias,N.getKdtId()||a.kdt_id).then(e=>{this.setVal({alias:e}),t(e)});}else t(e.query.alias)})})},getComponents(e){N.request({path:"/wscdeco/biz-component/list.json",data:{id:e,kdtId:this.id,stage:100,bizName:"itemTag",queryKeys:"id,kdtId"}}).then(e=>{this.setVal({tagComponents:e.components})})},getTagBaseInfo(e){this.tagParams=Object(B.c)({alias:e}),N.request({path:"/wscshop/goods-list/tag/base.json",method:"GET",query:Object(o.a)({alias:e},this.tagParams||{}),cacheConfig:{forceUpdate:!1,expire:60}}).then(t=>{var{tagInfo:a,subTag:s}=t,{title:i,subtitle:r,parsedComponents:n,groupId:l}=a;this.getComponents(l);var{buy_btn:c,show_title:d,show_ump_ambience:h=0,show_search_bar:g,buy_btn_type:p,size:u,size_type:m,price:f,title:b="",subtitle:w=""}=n[0]||{},y=r||i||w||b||"商品分组",S=[{alias:e,title:"全部"},...s],O=void 0===g||1==+g,v=S.length>1&&O?136:S.length<=1&&!O?40:92;this.setVal({layout:+u,showUmpAmbience:1==+h});var T=Object(A.b)({size:this.layout,buyBtn:c,buyBtnType:p,sizeType:m,price:f,showTitle:d},this.goodsOpt.itemCardOpt,{isTag:!0});this.setVal(Object(o.a)({activeName:e,groupData:S,navBarTitle:y,listQuery:Object(o.a)({alias:e},this.tagParams||{}),isAllGroupShow:!1,pageQuery:{alias:e,title:b,subtitle:w},stickyHeight:v,hasLoaded:!0,showSearchBar:O},T)),t.fetchGoodsSuccess&&t.tagGoods?this.setListData(t.tagGoods):this.fetchProductList()}).catch(e=>{this.setVal({activeName:"",groupData:[],isAllGroupShow:!1})})},setListData(e){var t,a;if(E.triggerLogger(e.list&&(null==(t=e.list[0])||null==(a=t.extraInfo)?void 0:a.slg)||"0","t"),e.list||1!==this.page){var{page:o}=this,{isLimitSold:s,limitSoldNum:i,goodsOpt:r={}}=this,{hasMore:n}=e,l=1==+o?[]:r.items,c=e.list.map(e=>e.alias),d=this.totalAlias.concat(c),h=d.length>=20,{listData:g,page:p,needLoadMore:u,isEmpty:m,list:f}=Object(j.a)(e.list||[],{page:o,pageSize:this.tagParams.pageSize,isLimitSold:s,limitSoldNum:i,spmType:"t",pageType:"goods",currentList:l,hasMore:n,loggerParam:{item_type:"goods"},layout:this.layout,isUmpInfoShow:this.showUmpAmbience,needFormatPrice:!1,titleConfig:{layoutType:(r.itemCardOpt||{}).layoutType,showTitle:(r.itemCardOpt||{}).titleOpt,sizeType:(r.itemCardOpt||{}).type},soldOutGoodsImg:this.soldOutGoodsImg}),b=this.goodsOpt.items||[];b=g["goodsOpt.items"]?[...g["goodsOpt.items"]]:b.concat(Object.values(g)),E.getSalesmanCard(f),this.setVal({page:p,needLoadMore:u,isEmpty:m,loading:!1,showTab:h,totalAlias:d,canShowNavBar:!0,"goodsOpt.items":b}),E.setGoodsViewLog(f,"tags")}else this.setVal({isEmpty:!0,loading:!1,"goodsOpt.items":[]})},getAliasPromise:(e,t)=>e?N.request({path:"/wscshop/api/showcase-retail/getRetailSubShopTagInfo.json",data:{source_alias:e,target_kdt_id:t}}).then(e=>e.alias).catch(e=>{throw Object(v.a)("/wscshop/common/error/not-exist",{title:"分组创建中/不存在",method:"redirectTo",query:{kdt_id:N.getKdtId(),type:"tag",redirect_url:Object(T.c)({withSlash:!0,withQuery:!0})}}),e}):new Promise(t=>{t(e)}),fetchProductList(){var{loading:e,page:t,order:a,orderBy:s,activeName:i,groupData:r}=this;if(!e){var n=this.showUmpAmbience||!1;return this.setVal({loading:!0}),N.request({path:"/wscshop/goods/goodsByTagAlias.json",data:Object(o.a)({},this.tagParams||{},{page:t,needActivity:n?1:0,needGroupFilter:r.length>1,tagAlias:i,order_by:s},a?{order:a}:{})}).then(e=>{this.setListData(e)}).catch(e=>{this.setVal({loading:!0}),Object(w.a)(e.msg||"没有找到商品哦～"),E.triggerLogger("0","t")})}},handleItemClick(e){E.handleItemClick(e)},showcaseHandleGoodsBuy(e){E.showcaseHandleGoodsBuy(e)},handleFilterChange(e){E.handleFilterChange(e)},handleItemImageLoaded(e){var t;void 0===e&&(e={}),N.logger.log({et:"view",ei:"view_list_goods",en:"列表商品曝光"});var a,{index:o,parentIndex:s}=null==(t=e.detail)?void 0:t.payload;0===o&&0===s&&(wx.hideToast(),null==(a=M.a.mark)||null==a.log||a.log({tag:"goods-group",scene:["route"]}))},handleRootTap(e){E.handleRootTap(e)}}}),t.store=this.store,E=this,this.ctx=t,Object.assign(this,Object(f.d)(this,["id","themeClass","loading","needLoadMore","pageQuery","filters","shareImgUrl","slgStatus","goodsOpt","uuid","listQuery","showTab","navBarTitle","canShowNavBar","totalAlias","__query__","route"],{setSelf:!0}),L.a,_.a,k.a,I.a,x.a),Object(f.b)(this,["setVal","fetchGroupPage","fetchAlias","fetchProductList","getTagBaseInfo","setListData","handleItemImageLoaded"]),this.ctx.data.cpsConfigKey="cps_goods_recommend_goods_group",this.ctx.data.shopBlockInfo={showServiceDue:!1,showStoreSwitch:!0,showShopStatus:!0,switchPageOptions:{},buyerAddress:"",isRetailShelf:!1,navigationbarConfigData:{}},this.store.watch("showTab",e=>{this.ctx.data.showTab=e}),this.store.watch("tagComponents",e=>{this.ctx.data.featureComponents=e}),this.ctx.watch("themeTag",e=>{this.ctx.data.themeTagObj=e}),this.store.watch("stickyHeight",e=>{this.ctx.data.stickyHeight=e})}beforePageCreate(){this.commonBeforePageCreate({slData:{sst:8}})}beforePageMount(e){var{navBarHeight:t}=Object(j.b)();this.setVal({navBarHeight:t,__query__:e.query,route:e.route});var{shopMetaInfo:a={}}=N.getShopInfoSync()||{};if(this.ctx.data.shopMetaInfo=JSON.parse(JSON.stringify(a)),a.lock_status===D)return wx.redirectTo({url:"/packages/common/lock/index"});this.showLoading(),Object(y.checkReLaunchShopSelect)(),this.filterBarOnLoad(),this.skuOnLoad(),this.commonOnLoad(),O.a.on("app:offlineId:change",()=>{this.fetchGroupPage(e)},this),this.fetchGroupPage(e)}onPageShow(){this.commondOnShow()}onPageHide(){this.commonOnHide()}pageDestroyed(){this.commonOnUnload()}showLoading(){wx.showToast({title:"加载中",icon:"loading"})}onReachBottom(){var{needLoadMore:e,loading:t}=this;e||b.a.trigger("float-share:show"+Object(C.a)(this)),(e||t)&&this.fetchProductList()}onPageScroll(e){e.scrollTop<=0||b.a.trigger("onPageScroll"+Object(C.a)(this),e)}onShareAppMessage(e){var{pageQuery:t={}}=this,{alias:a="",title:o="商品分组",subtitle:s="商品分组"}=t,i={path:P.a.add("/packages/goods-list/tag/index",{alias:a,title:o,subtitle:s}),title:s||o||"商品分组"};return this.shareImgUrl&&(i.imageUrl=this.shareImgUrl),this.getShareData(i,{extra:e})}},"@wsc-shop/share-tab":F.a,"@wsc-shop/shop-block":class{constructor(e){var{ctx:t}=e;this.ctx=t}},"@wsc-shop/search-bar":U.a,"@wsc-shop/filter-bar":H.a,"@wsc-shop/dc-goods":V.a,"@wsc-tee-statcenter/cps-recommend-goods":q.a,"@wsc-tee-decorate/floating-nav":z.a,"@wsc-tee-salesman/salesman-cube-block":Q.a,"@wsc-tee-shop/footer":W.a,"@wsc-tee-statcenter/goods-showcase-block":K.a,"@ext-tee-wsc-goods/biz-sku-manage":J.a,"@ext-tee-wsc-im/im-message-contact":Y.a,"@wsc-tee-decorate/feature-user-authorize-popup":Z.a,"@wsc-tee-decorate/jump-link":X.a,"@wsc-tee-decorate/dc-goods-tee":$.a}},te=p.default.getGlobal("ranta-app-runtime"),ae=te.getPageOptions({rantaOptions:Object(o.a)({page:"/packages/goods-list/tag/index"},ee),pageRuntimeName:"MogsuDxDqVfI",frameworkAppRuntime:te,tee:p.default,usedLifecycles:["onPullDownRefresh","onReachBottom","onPageShow","onPageHide","onPageScroll","beforePageMount","beforePageCreate","onShareAppMessage"]});p.default.page({mixins:[ae,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},Mqpn:function(e,t,a){var o=a("Fcif"),s=a("mQXz"),i=a.n(s),r=a("JIO9"),n=a("AqAW"),l=getApp();t.a={skuOnLoad(){n.a.on("component:sku:cart",e=>{e&&"add"===e.type&&wx.showToast({title:"添加购物车成功",icon:"none"})})},showcaseHandleGoodsBuy(e){var t,{alias:a,id:s,activityTypes:i,loggerParams:r={}}=(null==e||null==(t=e.detail)?void 0:t.payload)||{},{slg:n,alg:c}=r;l.logger.setContext({slg:n||"",alg_id:c||""},30);var d={goodsIdForBirthday:s,birthdayScene:"WEAAPP_DECORATE_GOODS"};l.isSwitchTab().then(t=>{var r="padding-bottom: "+(t?"calc(env(safe-area-inset-bottom) + 50px)":"calc(safe-area-inset-bottom)")+";z-index: 141;";this.ctx.data.themeVars=r,this.ctx.event.emit("featureSku:show",Object(o.a)({},e.detail.payload,{alias:a,activityTypes:i,goodsId:s},d))})},handleSkuClose(){this.setVal({"featureSkuData.showGoodsSku":!1})},handleItemClick(e){var t,{link:a,loggerParams:s,goodsPreloadOpt:n}=(null==e||null==(t=e.detail)?void 0:t.payload)||{};l.logger.log({et:"click",ei:"click_goods_detail",en:"点击商品详情"});var{alg:c,slg:d,banner_id:h,rank_no:g,rank_type:p}=s;a.query=i()(a.query,["bannerId"]);var u={};g&&p&&(u={rank_type:p,rank_no:g}),Object(r.a)(a,Object(o.a)({},u,{banner_id:h,alg:c,slg:d,goodsPreloadOpt:n}))}}},N49k:function(e,t,a){t.a=class{constructor(e){var{ctx:t}=e;this.ctx=t}}},ORrb:function(e,t,a){t.a=class{constructor(e){var{ctx:t}=e;this.ctx=t}}},QFAZ:function(e,t,a){a.d(t,"a",function(){return n}),a.d(t,"b",function(){return l});var o=a("Fcif");var s=function(e,t,a){void 0===t&&(t=""),void 0===a&&(a=0);var o={};return e&&0!==e.length&&"string"==typeof t?(e.forEach((e,s)=>{var i=a+s;o[t?t+"["+i+"]":i]=e}),o):o},i=a("1Uvd"),r=a("SxGv");function n(e,t){var{page:a,pageSize:n,currentList:l,isLimitSold:c,limitSoldNum:d,hasMore:h,spmType:g,pageType:p,loggerParam:u={},isUmpInfoShow:m=!1,layout:f,needFormatPrice:b=!0,titleConfig:w,soldOutGoodsImg:y}=t,S=e||[],O=S.some(function(e){void 0===e&&(e={});var t=e.rankInfoDTO&&0!==Object.keys(e.rankInfoDTO).length,a=+e.salesmanRebateMaxPrice||(e.extension||{}).openSalesmanBooth,o=+e.guideCommission||(e.extension||{}).openGuideBooth;return t||a||e.showRecommendedCard||o}),v=S.map((e,t)=>{var a=Object(r.a)({goods:e,index:t,isUmpInfoShow:m,layout:f,needFormatPrice:b,showExtra:O,soldOutGoodsImg:y});w&&(a.titleOpt=Object(r.c)(a.titleOpt,w,t));var{totalSoldNum:s}=a.otherOpt,{rankType:n,rankNo:l}=a.rankOpt,{slg:h="",alg:S=""}=a.extraInfo||{},{id:v}=a.actionOpt,T=g+"."+v+"~"+p+"~"+(t+1)+"~"+Object(i.a)(8);0==+s||c&&+s<d||(a.soldNumOpt={totalSoldNum:s});var _={};return l&&n&&(_={rank_type:n,rank_no:l}),a.actionOpt=Object(o.a)({},a.actionOpt,{loggerParams:Object(o.a)({goods_id:v,banner_id:T,item_id:v,alg:S,slg:h},_,u)}),a.salesmanRebatePrice=e.salesmanRebatePrice,a.salesmanRebateMaxPrice=e.salesmanRebateMaxPrice,a.guideCommission=e.guideCommission,a}),T=1==+a?{"goodsOpt.items":v}:s(v,"goodsOpt.items",l.length),_=!1;return(void 0!==h?h:e.length===n)&&(a++,_=!0),{list:v,listData:T,needLoadMore:_,isEmpty:1===a&&0===v.length,page:a}}function l(){var e=wx.getSystemInfoSync();return{navBarHeight:e.statusBarHeight+44,statusBarHeight:e.statusBarHeight}}},SZc0:function(e){e.exports=JSON.parse("{}")},SxGv:function(e,t,a){a.d(t,"b",function(){return g}),a.d(t,"c",function(){return p}),a.d(t,"a",function(){return b});var o=a("Fcif"),s=a("zMoS"),i=a("jmjq"),r=a.n(i),n=a("oNZJ"),l=a("lCVF"),c=a.n(l),d=a("cqgp");function h(e){var{layout:t,sizeType:a}=e,o=t===n.h.SMALL||a===n.q.SAMPLE&&t!==n.h.LIST?8:12;return{marginTop:o,height:(t===n.h.BIG?22:36)+o}}function g(e,t,a){void 0===a&&(a={});var{titleOpt:s,priceOpt:i,imgOpt:r}=t,{fill:l}=r,{buyBtnType:c,buyBtn:d,sizeType:g,size:p,showTitle:u,price:m}=e,f=3===p?"one":n.e[p],b=1==+d?n.c[+c]:void 0;a.isTag&&1==+c&&b&&(b.name="cart-circle-o");var w=3===p?n.d.HORIZONTAL:n.d.VERTICAL,y=n.m[+g],S=function(e,t){var{showTitle:a,layout:s,sizeType:i}=t;if(!a&&s!==n.h.LIST)return null;var{height:r}=h({sizeType:i,layout:s});return Object(o.a)({},e,{titleFontSize:n.p[s],titleLines:s===n.h.BIG?1:2,bgColor:"transparent",height:r+"px"})}(s,{layout:p,showTitle:+u,sizeType:y});return y===n.q.WATERFALL&&(l="width"),{"goodsOpt.itemCardOpt.imgOpt.fill":l,"goodsOpt.itemCardOpt.titleOpt":S,"goodsOpt.itemCardOpt.priceOpt":1==+m?i:void 0,"goodsOpt.itemCardOpt.btnOpt":b,"goodsOpt.itemCardOpt.type":y,"goodsOpt.itemCardOpt.layoutType":f,"goodsOpt.itemCardOpt.layout":w,"goodsOpt.itemCardOpt.textAreaOpt":null,"goodsOpt.layoutOpt.type":f}}function p(e,t,a){if(!t.showTitle)return null;if("hybrid"===t.layoutType&&e){var s={},{height:i}=h({sizeType:t.sizeType,layout:a%3==0?n.h.BIG:n.h.SMALL});a%3==0&&(s.titleFontSize=n.p[n.h.BIG],s.titleLines=1),Object.assign(e,Object(o.a)({},s,{height:i+"px"}))}return e}function u(e,t,a){void 0===t&&(t="goods"),void 0===a&&(a={});var o={},i={};"groupon"===t&&(i=Object(s.a)(e,"goodsInfo",{})),"period_buy"===t&&(i=Object(s.a)(e,"itemsInfo",{})),"member_goods"===t&&(i=Object(s.a)(e,"goodsItemDTO",{})),"points_goods"===t&&(i=Object(s.a)(e,"generalGoodsInfoDTO",{}));try{if("ump_limitdiscount"===t)o={image:{url:e.imageUrl,width:0,height:0},alias:e.idAlias,price:a.price,title:e.title};else if("bargain"===t)o={image:{url:e.thumbUrl,width:0,height:0},alias:e.alias,price:a.price,title:e.title};else if("ump_seckill"===t)o={image:{url:e.thumbUrl,width:0,height:0},alias:e.goodsAlias,price:a.price,title:i.title};else if("points_goods"===t)o={image:{url:i.generalGoodsImg,width:0,height:0},alias:i.generalGoodsAlias,price:e.price||a.price,title:i.generalGoodsTitle};else if("member_goods"===t)o={image:{url:i.goodsPic,width:0,height:0},alias:i.goodsAlias,price:e.price||a.price,title:i.goodsTitle};else if("groupon"===t||"period_buy"===t)o={image:{url:i.attachmentUrl,width:i.width,height:i.height},alias:i.alias,price:e.price||a.price,title:e.title};else if(e.picture&&"goods"===t){var n=e.picture;"string"==typeof e.picture&&(n=JSON.parse(e.picture)),o={image:n.find(t=>t.url===e.imageUrl),alias:e.alias,price:r()(null==e.activityPrice?e.price:e.activityPrice,!0,!1),title:e.title}}else"goods"===t&&e.imageUrl&&e.width&&e.height&&(o={image:{url:e.imageUrl,width:e.width,height:e.height},alias:e.alias,price:r()(null==e.activityPrice?e.price:e.activityPrice,!0,!1),title:e.title})}catch(e){}return o._assign=!0,o}function m(e,t){var a=function(e){var{rankNo:t,rankType:a}=e.rankInfoDTO||{rankNo:"",rankType:""};return t&&a?{title:"本店"+n.l[a]+"第"+t,titleColor:"var(--icon, #323233)"}:null}(e)||function(e){var{maxCommissionStr:t}=Object(d.a)({profitRange:[e.salesmanRebateMaxPrice],commissionSendType:e.salesmanCommissionSendType,commissionConfigDTO:e.salesmanCommissionConfigDTO,customPointsName:e.customPointsName}),a=!!t;if(a||e.extension&&e.extension.openSalesmanBooth){var o=" ";return a&&(o="最高赚 "+t),{title:o,titleColor:"var(--general, #ff720d)"}}return null}(e)||function(e){var t=+e.salesmanRebatePrice,a=+e.guideCommission;if(e.extension&&e.extension.openGuideBooth||a){var o=" ";if(!t&&a)o="预计赚"+c()(Number(e.guideCommission))+"元";return{title:o,titleColor:"#ff720d"}}return null}(e)||function(e){if(Object(s.a)(e,"showRecommendedCard",!0)){return{title:e.recommendedCard||" ",titleColor:"var(--general, #999999)"}}return null}(e);return a||t?{_assign:!0,list:[Object(o.a)({title:" "},a,{vMargin:4,hMargin:0,bgColor:"transparent",titleFontSize:12,titleLines:1,titleFontWeight:"normal",titleExtraStyle:{"line-height":1}})],align:"left"}:null}function f(e,t){if(t)return function(e){var t=e.map(e=>{var{labelThemeType:t,label:a,preLabel:o,type:s}=e;return"other"===t&&(e.color="#FAAB0C"),{type:t,label:a,preLabel:o,labelType:s}});return(t=t.filter(e=>{var{labelType:t}=e;return t!==n.j})).find(e=>{var{labelType:t}=e;return t&&n.f.includes(t)})&&(t=t.filter(e=>{var{labelType:t}=e;return t&&!n.g.includes(t)})),t}(e);var a,o,s,i=[],r=e.filter(e=>n.i.indexOf(e.type)<0);return a={},o=[],s=[],i=r.map((e,t)=>{if(e.type===n.a.MEET_REDUCTION||e.type===n.a.POSTAGE_FREE){var{postageFreeType:i}=e;if(a[0])return o.push(t),e;0==+i&&(o=[...o,...s]),+i>0&&s.push(t),a[i]?+e.postageFreeThreshold>=a[i].postageFreeThreshold?o.push(t):(o.push(a[i].index),a[i]={postageFreeThreshold:+e.postageFreeThreshold,index:t}):a[i]={postageFreeThreshold:+e.postageFreeThreshold,index:t}}return e}).filter((e,t)=>o.indexOf(t)<0),(i=function(e){return(e=e.filter(e=>{var{type:t}=e;return t!==n.j})).find(e=>{var{type:t}=e;return n.f.includes(t)})&&(e=e.filter(e=>{var{type:t}=e;return!n.g.includes(t)})),e}(r)).unshift(...function(e){return e.filter(e=>n.i.indexOf(e.type)>-1).map(e=>({preLabel:e.preLabel,label:e.priceLabel,type:"primary"}))}(e)),i}function b(e){var{goods:t,index:a=0,isUmpInfoShow:s,layout:i,needFormatPrice:l=!0,showExtra:c=!1,soldOutGoodsImg:d}=e,{imageUrl:h,labelViewModel:g={}}=t,p="";2==+t.soldStatus&&0!=+t.buyWay&&(p="soldout");var b={_assign:!0,src:h,mask:p,keyLabel:void 0,soldOutGoodsImg:d};if(g.labelGroupModels){var w=g.labelGroupModels.find(e=>1===e.type)||{},y=w.labelModels&&w.labelModels[0].name||"";b.keyLabel=y}var S={title:t.title},O=t.extraInfo||{},v=t._originActivityPrice||t.activityPrice||t.price,T={price:l?r()(v,!0,!1):v},_=t._originPrice||t.price,k={price:t.origin||(+t.activityPrice<+_?l?r()(_,!0,!1):_:"")},I=t.activityInfos||[],x=f(I,s),C=3;void 0!==i&&(i===n.h.THREE||i===n.h.SWIPE?C=1:i===n.h.SMALL||i===n.h.LIST?C=2:i===n.h.HYBRID&&(C=a%3==0?3:2));var P={_assign:!0,list:x.slice(0,C)},L="",B={};if(I&&I.length){var{type:j,activityAlias:A,activityId:G}=I[0]||{};"seckill"===j&&(L=A),"helpCut"===j&&(B={activityId:G,umpType:j})}var{comboMark:M={}}=t,R=M.isCombo&&1===M.comboType,N={_assign:!0,alias:t.alias,id:t.id,postage:t.postage,isVirtual:t.isVirtual,picture:t.imageUrl,link:Object(o.a)({type:L?"seckill":"goods",alias:L||t.alias},B),isOptionalCombo:R},D=m(t,c),E=Object(o.a)({},t.itemRankDTO||t.rankInfoDTO||{}),F={sellPoint:t.sellPoint,totalSoldNum:t.totalSoldNum},U=t.goodsCartDTO?Object(o.a)({},t.goodsCartDTO,{_assign:!0}):{num:0,_assign:!0};return Object(o.a)({imgOpt:b,titleOpt:S,extraInfo:O,priceOpt:T,oPriceOpt:k,actionOpt:N,tagsOpt:P,goodsPreloadOpt:u(t)},t.preSale?{activityOpt:{_assign:!0,text:"预售"}}:{},{extOpt:D,rankOpt:E,otherOpt:F,btnGoodsNumberOpt:U})}},TioH:function(e,t,a){var o=a("Fcif"),s=a("AqAW"),i=a("DXKY"),r=a("Yt9W"),n=a("7sy2"),l=a("2wjL"),c=a("lRMv"),d=a("4Kfr"),h=a("WOkX"),g=a("gc3r"),p=getApp();t.a={commonBeforePageCreate(e){var{slData:t}=e;this.ctx.data.kdtId=p.getKdtId(),this.ctx.logger.setPageAsyncLog(),this.ctx.data.shopBaseInfo={kdtId:p.getKdtId()};var{shopMetaInfo:a={}}=p.getShopInfoSync()||{};this.ctx.data.shopMetaInfo=JSON.parse(JSON.stringify(a)),this.store.watch("navBarTitle",e=>{this.ctx.data.navBarTitle=e}),this.store.watch("canShowNavBar",e=>{this.ctx.data.canShowNavBar=e}),this.store.watch("listQuery",e=>{this.ctx.data.listQuery=e}),this.store.watch("filters",e=>{this.ctx.data.filters=e}),this.store.watch("themeClass",e=>{this.ctx.data.themeClass=e}),this.store.watch("totalAlias",e=>{this.ctx.data.totalAlias=e}),this.store.watch("uuid",e=>{this.ctx.data.uuid=e}),this.store.watch("goodsOpt",e=>{this.ctx.data.goodsOpt=e,this.ctx.data.pageBgColor="list"===e.layoutOpt.type?"#fff":"#f7f8fa"},{deep:!0}),this.ctx.process.define("handleItemClick",e=>{this.handleItemClick(e)}),this.ctx.process.define("showcaseHandleGoodsBuy",e=>{this.showcaseHandleGoodsBuy(e)}),this.ctx.process.define("handleFilterChange",e=>{this.handleFilterChange(e)}),this.ctx.process.define("handleItemImageLoaded",e=>{this.handleItemImageLoaded(e)}),this.ctx.process.define("handleChangeLayoutType",e=>{this.setVal(Object(o.a)({},e))}),Object(g.a)(Object(o.a)({gst:6,getSalesmanData:(e,t)=>{e||(this.ctx.data.salesmanShareData=t)}},t))},commonOnLoad(){p._routeStack?p._routeStack.push(this.route):p._routeStack=[this.route]},commondOnShow(){var e=this,t=getCurrentPages()||[{}];i.a.trigger("page:lifetimes:show",{route:this.route}),s.a.once("goodsTag:loaded",function(a,o){var{spmType:s}=void 0===o?{}:o;Object(r.d)(e.route,e.id,a,s,t)}),Object(n.d)({path:this.route,query:this.__query__})},commonOnHide(){i.a.trigger("page:lifetimes:hide",{route:this.route})},commonOnUnload(){var e=(p._routeStack||[]).findIndex(e=>this&&e===this.route);-1!==e&&p._routeStack.splice(e,1),s.a.off(null,null)},getShareData(e,t){var{extra:a={}}=t,s=getApp(),i=e.loggerParams||{};s.logger.log({et:"click",ei:"share",en:"转发",params:Object(o.a)({share_cmpt:"native_custom"},i)});var{from:r,target:n}=a,g={menu:"native_wechat",button:"native_custom"}[r],p=e.path,u=l.a.getAll(p),{ban_default_kdt_id:m}=u,f=Object(o.a)({},u,c.i,{is_share:1,share_cmpt:g}),b=Object(d.a)();b&&(f.guide_second_sharer_id=b);var{salesmanShareData:w}=this.ctx.data||{};w&&w.share&&(f=Object(o.a)({},f,Object(h.c)({sl:w.seller}))),f.kdt_id="true"===m?u.kdt_id||s.getKdtId()||"":s.getKdtId()||"";var y=s.logger.getGlobal()||{},S=y.context||{},O=y.user||{};S.dc_ps&&(f.dc_ps=S.dc_ps||""),O.uuid&&(f.from_uuid=O.uuid||""),s.getShopInfoSync().isMultiStore&&(f.offlineId=s.getOfflineId()),p=l.a.add(p,f),e.noOfflineId&&(p=l.a.remove(p,"offlineId"));var v="/pages/common/blank-page/index?weappSharePath="+encodeURIComponent(p),T=Object(o.a)({},e,{path:v});return"salesman"===(null==n?void 0:n.id)&&(T.promise=new Promise(e=>{setTimeout(()=>{e(T)},300)})),T}}},U8nN:function(e,t){e.exports={d:"kdtId;4",c:"GoodsTee",cc:""}},UC9k:function(e,t,a){var o=a("JDRw");a.d(t,"Biz2Dmc",function(){return o.a}),a.d(t,"HAS_GOODS_SHOWCASE_PAGE_TYPES",function(){return o.b}),a.d(t,"SHOWCASE_ITEM_LIST",function(){return o.c}),a.d(t,"URL_PATTERN_MAP_MINI",function(){return o.e}),a.d(t,"URL_PATTERN_MAP_WEB",function(){return o.f});a("Wag8")},Wag8:function(e,t){},"cH+H":function(e,t,a){var o={ascend:"asc",descend:"desc"},s=getApp();t.a={filterBarOnLoad(){var e=this;s.request({path:"/wscshop/shop/config.json",data:{key:"goods_detail_sales"}}).then(e=>{var{goods_detail_sales:t=null}=e;if(t){var{show:a=0,limit:o=!1,limit_num:i=0}=JSON.parse(t);this.computedFilters(a,o,i)}else s.getShopConfigData().then(e=>{var{buy_record:t=0}=e;this.computedFilters(t,!1,0)})}),s.getShopConfigData().then(function(t){void 0===t&&(t={}),e.setVal({soldOutGoodsImg:t.sold_out_goods_flag})})},computedFilters(e,t,a){var o=this.filters.slice(),i=s.getOfflineId(),r=s.getOfflineSeparatePrice(),n=0==+i||i&&0==+r;n&&o.splice(1,0,{title:"价格",value:"activityPrice",type:"sort",sortDirection:"ascend"}),1==+e&&o.splice(1,0,{title:"销量",value:"totalSoldNum"}),(1==+e||n)&&this.setVal({filters:o,isLimitSold:t,limitSoldNum:+a,"goodsOpt.itemCardOpt.soldNumOpt":+e?{}:null})},handleFilterChange(e){var{detail:{filter:t}}=e,a=t.value!==this.orderBy||o[t.sortDirection]!==this.order;this.setVal({page:1,orderBy:t.value,totalAlias:a?[]:this.totalAlias,order:o[t.sortDirection]||""}),wx.pageScrollTo({scrollTop:0,duration:0}),this.fetchProductList()}}},cZBx:function(e,t,a){a.d(t,"a",function(){return s});var o=a("US/N");function s(e){return Object(o.default)({method:"GET",path:"/wscstatcenter/recommend/float-goods.json",data:e,errorMsg:"获取商品悬浮窗图标信息错误",config:{noQuery:!0},options:{useCdn:!0}})}},d9dF:function(e,t,a){t.a=class{constructor(e){var{ctx:t}=e;this.ctx=t}}},dHkL:function(e,t,a){a.d(t,"a",function(){return o});class o{}},iMae:function(e,t,a){t.a=class{constructor(e){var{ctx:t}=e;this.ctx=t}}},jS8r:function(e,t,a){a.d(t,"a",function(){return l}),a.d(t,"b",function(){return c});var o=a("Fcif"),s=a("tuFO"),i=a.n(s),r=a("JDRw");function n(e){var{kdtId:t,oid:a,pathSuffix:o}=e;return i()(r.d+"/"+o+"?kdtId="+t+"&oid="+a,"h5",t)}function l(e){var{showcaseItemList:t,kdtId:a,oid:s}=e;return t.map(e=>Object(o.a)({},e,{moreUrl:n({kdtId:a,oid:s,pathSuffix:e.pathSuffix})}))}function c(e,t){var a=0;return Object.keys(e).some(o=>e[o].some(e=>!!e.test(t)&&(a=Number(o),!0))),a}},jTuQ:function(e,t){e.exports={d:"cpsConfigKey;2;kdtId;2;shopMetaInfo;2;shopBaseInfo;2;shopBlockInfo;2;showTab;2;navBarTitle;2;canShowNavBar;2;listQuery;2;totalAlias;2;filters;2;themeClass;2;goodsOpt;2;uuid;2;goods_detail;2;listType;2;pageBgColor;2;themeVars;2;themeTagObj;2;themeCSS;4;themeTag;4",e:"featureSku:show",w:"GoodsListAllPageSetup",wc:"SearchBar;FilterBar;ShareTab;DcGoods;ShopStatus;ShopTopBar;ShopBlock;featureSku",p:"handleItemClick;showcaseHandleGoodsBuy;handleFilterChange;handleChangeLayoutType;handleItemImageLoaded",pi:"autoEnterShop",li:"beforePageCreate;beforePageMount;onPageShow;onReachBottom;onPullDownRefresh;onShareAppMessage;onPageScroll"}},jURq:function(e,t){e.exports={d:"openFloatGoods;2;themeVars;4;kdtId;4;buyerId;4;offlineId;4;shopMetaInfo;4;hasGoodsShowcase;4",e:"",el:"goods:showcase",w:"GoodsShowcase",wc:"",wd:"GoodsShowcase",l:"",lc:"",p:"",pi:"",c:"",cc:""}},oNZJ:function(e,t,a){a.d(t,"m",function(){return s}),a.d(t,"q",function(){return i}),a.d(t,"h",function(){return r}),a.d(t,"d",function(){return n}),a.d(t,"c",function(){return l}),a.d(t,"f",function(){return c}),a.d(t,"g",function(){return d}),a.d(t,"a",function(){return h}),a.d(t,"i",function(){return g}),a.d(t,"j",function(){return p}),a.d(t,"p",function(){return u}),a.d(t,"n",function(){return m}),a.d(t,"e",function(){return w}),a.d(t,"b",function(){return O}),a.d(t,"o",function(){return v}),a.d(t,"k",function(){return T}),a.d(t,"l",function(){return _});var o=a("Fcif"),s={0:"card",1:"waterfall",2:"simple",3:"promotion",4:"multi",5:"card2",6:"points",7:"card-shadow",8:"tag-left"},i={WATERFALL:"waterfall",SAMPLE:"simple"},r={BIG:0,SMALL:1,HYBRID:2,LIST:3,THREE:5,SWIPE:6},n={HORIZONTAL:"horizontal",VERTICAL:"vertical"},l={1:{name:"cart-o",type:"icon",size:24},2:{type:"icon",name:"add-o"},3:{corner:"circle",name:"马上抢",theme:"primary",type:"btn"},4:{type:"btn",name:"购买"}},c=["customerDiscount","mergedCustomerDiscount"],d=["seckill","limitTimeDiscount","groupon","tuan","helpCut","helpDepositExpansion","coupon"],h={MEET_REDUCTION:"MEET_REDUCTION",SECKILL:"SECKILL",LIMIT_TIME_DISDCOUNT:"LIMIT_TIME_DISDCOUNT",BALE:"BALE",DEPOSIT_EXPANSION:"DEPOSIT_EXPANSION",HELP_DEPOSIT_EXPANSION:"HELP_DEPOSIT_EXPANSION",GROUPON:"GROUPON",POSTAGE_FREE:"POSTAGE_FREE",SECOND_HALF:"SECOND_HALF",TUAN:"TUAN",CUSTOMER_DISCOUNT:"CUSTOMER_DISCOUNT",MERGED_CUSTOMER_DISCOUNT:"MERGED_CUSTOMER_DISCOUNT",HELP_CUT:"HELP_CUT",COUPON:"COUPON",RECOMMENDED_CARD:"RECOMMENDED_CARD"},g=["SECKILL","GROUPON","LIMIT_TIME_DISDCOUNT","TUAN"],p="recommendedCard",u={[r.BIG]:16,[r.SMALL]:13,[r.HYBRID]:13,[r.LIST]:14,[r.THREE]:13,[r.SWIPE]:13},m=function(e){return void 0===e&&(e={}),{type:"card",layoutType:"two",layout:n.VERTICAL,corner:"rect",imgOpt:{useSkeleton:!0},textAreaOpt:{skeletonList:[{skeletonStyle:"width: 100%;margin: 2px 0 8px 0;--skeleton-row-height: "+(e.oneHeight||20)+"px"},{skeletonStyle:"height: 16px;margin-top: 6px; width: "+(e.twoWidth||100)+"px;"},{skeletonStyle:"width: "+(e.threeWidth||60)+"px;margin: "+(e.threeMargin||"8px 0 12px 0")+";--skeleton-row-height: 20px"}],textAreaHeight:e.areaHeight||98,useSkeleton:!0}}},f={hMargin:0,height:"44px",titleFontSize:13,titleFontWeight:"400",titleLines:2,vMargin:0},b={layoutType:"two",align:"left",btnOpt:l[1],layout:n.VERTICAL,type:"card",corner:"circle",theme:"theme",imgOpt:{fill:"contain",ratio:"1-1",showKeyLabel:!0,needPreload:!0},priceOpt:{fontSize:18,fontWeight:"400",tagGap:2},oPriceOpt:{color:"#c8c9cc",delLine:!0,fontSize:12,tagGap:2},tagsOpt:{textAlign:"left"},titleOpt:f,preSaleGoodsLabel:"0"},w={0:"one",1:"two",2:"hybrid",3:"list",5:"three",6:"swipe"},y={type:"two",itemMargin:8,layoutMargin:8},S={type:"goods",isSync:!0,loading:!1,items:[],triggerCreateInit:!0},O=Object(o.a)({},S,{itemCardOpt:b,layoutOpt:y,skeletonOpt:{two:m()},isShowGoodsAddNumber:!0}),v=Object(o.a)({},S,{itemCardOpt:b,layoutOpt:y,isShowGoodsAddNumber:!0}),T=(Object(o.a)({},S,{itemCardOpt:Object(o.a)({},b,{titleOpt:Object(o.a)({},f,{height:"48px",titleFontSize:14}),layoutType:"one",layout:n.HORIZONTAL}),layoutOpt:Object(o.a)({},y,{type:"one"}),skeletonOpt:{default:Object(o.a)({},m({oneHeight:16,twoWidth:16,threeWidth:73,threeMargin:"60px 0 12px 0",areaHeight:0}),{layoutType:"one",layout:n.HORIZONTAL})}}),Object(o.a)({},S,{itemCardOpt:b,layoutOpt:Object(o.a)({},y,{type:"two"}),skeletonOpt:{two:m()},isShowGoodsAddNumber:!0})),_={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"}},onYG:function(e){e.exports=JSON.parse("{}")},rd5n:function(e,t,a){a.d(t,"a",function(){return r});a("Fcif");var o=a("taYb"),s=(a("2wjL"),a("a1Mm")),i=a("GFa9");a("DXqK"),a("1Uvd"),a("xyw3"),a("AqAW"),getApp();o.a.toCamelCase,o.a.toSnakeCase,s.a;function r(e){i.a.navigate({url:e})}},"uky+":function(e){e.exports=JSON.parse("{}")},"vf+9":function(e,t,a){var o=a("Fcif"),s=a("XCh3"),i=a("QLod"),r=a("F9Sv"),n={search:{et:"view",ei:"search_goods_view",en:"商品数据曝光-小程序",pt:"GoodsSearch"},tags:{et:"view",ei:"tags_goods_view",en:"商品数据曝光-小程序",pt:"GoodsTags"},allpro:{et:"view",ei:"all_goods_view",en:"商品数据曝光-小程序",pt:"GoodsAll"}},l=getApp();t.a={getUUid(){var{user:{uuid:e}={}}=l.logger.getGlobal()||{};this.setVal({uuid:e||""})},setGoodsViewLog(e,t){if(void 0===t&&(t="search"),e.length){var a={slg:e[0].extraInfo&&e[0].extraInfo.slg||"",alg_id:e[0].extraInfo&&e[0].extraInfo.alg||""};"search"!==t&&(a.words="",a.words_type=""),l.logger.setContext(a,30),setTimeout(()=>{l.logger.log(Object.assign(n[t],{params:{goods:this.formatData(e)}})),Object(s.a)(Object(s.b)("view",this.formatLoggerList(e)))},1e3)}},formatData(e){var t=e.map(function(e){return void 0===e&&(e={}),{goods_id:(e.actionOpt||{}).alias,goods_name:(e.titleOpt||{}).title}});return JSON.stringify(t)},formatLoggerList(e){var t=[];return e.forEach(function(e){void 0===e&&(e={}),t.push((e.actionOpt||{}).loggerParams)}),t},triggerLogger(e,t){this.slgStatus&&(this.setVal({slgStatus:!1}),setTimeout(()=>{this.ctx.logger.setPageInitConfig({pageType:t,eventParams:{slg:e}})},0))},handleRootTap(e){if(!this.route){var t=getCurrentPages()||[];this.route=t[t.length-1].route}var a=Object(i.d)(this.route),s=Object(r.a)(e,{supportCustomNav:a});null!==s&&l.logger.log({et:"custom",ei:"hot_click",en:"热力图点击",si:l.getKdtId(),params:Object(o.a)({is_fix:0},s)})}}},w0Oi:function(e,t){e.exports={d:"shopBlockInfo;6;stickyHeight;6",w:"ShopBlockMain",li:""}},yUw6:function(e,t,a){a.d(t,"b",function(){return r}),a.d(t,"c",function(){return n}),a.d(t,"a",function(){return l});var o=a("Fcif"),s=a("8B9M"),i=e=>{var{user:{uuid:t}={}}=e.logger.getGlobal()||{};return t},r=e=>{var t=Object(s.a)(),{keyword:a,exhibitionTag:r=!1,type:n,extra:l={}}=e;return Object(o.a)({page_size:20,page:1,keyword:encodeURIComponent(a),order_by:"",offline_id:t.getOfflineId(),from:"weapp",support_paid_content:!0,json:1,openIndependentPrice:t.getOfflineSeparatePrice(),activityPriceIndependent:1,uuid:i(t),words_type:n,showMultiStagePromotion:r,needGoodsRank:!0},l)},n=e=>{var t=Object(s.a)(),{alias:a}=e||{};return{alias:a,pageSize:20,page:1,order_by:"",offline_id:t.getOfflineId(),json:1,isShowPeriod:1,openIndependentPrice:t.getOfflineSeparatePrice(),activityPriceIndependent:1,uuid:i(t),tagAlias:a,needGoodsRank:!0,supportCombo:!0,excludedComboSubType:"[\"none\"]"}},l=e=>{var t=Object(s.a)(),{extra:a={}}=e;return Object(o.a)({pageSize:20,page:1,order_by:"algPVD30",json:1,openIndependentPrice:t.getOfflineSeparatePrice(),activityPriceIndependent:1,needGoodsRank:!0,isRetailShop:+(t.globalData.isRetailApp||!1)},a)}},yiu3:function(e,t){e.exports={w:"SearchBarMain",li:""}},zNNd:function(e,t){e.exports={d:"showShareFloating;6;listQuery;6;totalAlias;6",w:"ShareFloatingMain",li:""}}};
},{isPage:false,isComponent:false,currentFile:'packages/goods-list/c.js'});$gwx3_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_0 || [];
function gz$gwx3_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'cell']],[[4],[[5],[[5],[[7],[3,'size']]],[[9],[[9],[[9],[[8],'center',[[7],[3,'center']]],[[8],'required',[[7],[3,'required']]]],[[8],'borderless',[[2,'!'],[[7],[3,'border']]]]],[[8],'clickable',[[2,'||'],[[7],[3,'isLink']],[[7],[3,'clickable']]]]]]]]]])
Z([3,'c898ed hover-class'])
Z([3,'70'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'icon']])
Z([3,'c7e922'])
Z([3,'c63c79'])
Z(z[5])
Z([1,true])
Z([3,'icon'])
Z([3,'b4774 title-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'titleStyle']],[[5],[[9],[[8],'titleWidth',[[7],[3,'titleWidth']]],[[8],'titleStyle',[[7],[3,'titleStyle']]]]]])
Z([[7],[3,'title']])
Z(z[9])
Z([3,'title'])
Z([[2,'||'],[[7],[3,'label']],[[7],[3,'useLabelSlot']]])
Z([3,'ffe13 label-class'])
Z([[7],[3,'useLabelSlot']])
Z([3,'label'])
Z([[7],[3,'label']])
Z([3,'e2b4d value-class'])
Z([[2,'||'],[[7],[3,'value']],[[2,'==='],[[7],[3,'value']],[1,0]]])
Z(z[9])
Z([[7],[3,'isLink']])
Z([3,'ad5eb right-icon-class'])
Z([3,'aeaa7'])
Z([[2,'?:'],[[7],[3,'arrowDirection']],[[2,'+'],[[2,'+'],[1,'arrow'],[1,'-']],[[7],[3,'arrowDirection']]],[1,'arrow']])
Z(z[9])
Z([3,'right-icon'])
Z([3,'extra'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_0=true;
var x=['./packages/goods-list/@vant/weapp/dist/cell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_0_1()
var oD=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
var hG=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(fE,hG)
}
else{fE.wxVkey=2
var oH=_n('slot')
_rz(z,oH,'name',10,e,s,gg)
_(fE,oH)
}
var cI=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
}
else{oJ.wxVkey=2
var aL=_n('slot')
_rz(z,aL,'name',15,e,s,gg)
_(oJ,aL)
}
var lK=_v()
_(cI,lK)
if(_oz(z,16,e,s,gg)){lK.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',17,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,18,e,s,gg)){eN.wxVkey=1
var bO=_n('slot')
_rz(z,bO,'name',19,e,s,gg)
_(eN,bO)
}
else if(_oz(z,20,e,s,gg)){eN.wxVkey=2
}
eN.wxXCkey=1
_(lK,tM)
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oD,cI)
var oP=_n('view')
_rz(z,oP,'class',21,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,22,e,s,gg)){xQ.wxVkey=1
}
else{xQ.wxVkey=2
var oR=_n('slot')
_(xQ,oR)
}
xQ.wxXCkey=1
_(oD,oP)
var cF=_v()
_(oD,cF)
if(_oz(z,24,e,s,gg)){cF.wxVkey=1
var fS=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(cF,fS)
}
else{cF.wxVkey=2
var cT=_n('slot')
_rz(z,cT,'name',29,e,s,gg)
_(cF,cT)
}
var hU=_n('slot')
_rz(z,hU,'name',30,e,s,gg)
_(oD,hU)
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/cell/index.wxml'] = [$gwx3_XC_0, './packages/goods-list/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/cell/index.wxml'] = $gwx3_XC_0( './packages/goods-list/@vant/weapp/dist/cell/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/cell/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/cell/index.js";define("packages/goods-list/@vant/weapp/dist/cell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/cell/index.js'});require("packages/goods-list/@vant/weapp/dist/cell/index.js");$gwx3_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
function gz$gwx3_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cae4d'])
Z([[7],[3,'useSlot']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_1=true;
var x=['./packages/goods-list/@vant/weapp/dist/count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_1_1()
var cW=_n('view')
_rz(z,cW,'class',0,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,1,e,s,gg)){oX.wxVkey=1
var lY=_n('slot')
_(oX,lY)
}
else{oX.wxVkey=2
}
oX.wxXCkey=1
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/count-down/index.wxml'] = [$gwx3_XC_1, './packages/goods-list/@vant/weapp/dist/count-down/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/count-down/index.wxml'] = $gwx3_XC_1( './packages/goods-list/@vant/weapp/dist/count-down/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/count-down/index.js";define("packages/goods-list/@vant/weapp/dist/count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("hLom",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hLom:function(t,i,e){e.r(i);var s=e("py6f"),a=e("tkH8");function r(t){return setTimeout(t,30)}Object(s.a)({props:{useSlot:Boolean,millisecond:Boolean,time:{type:Number,observer:"reset"},format:{type:String,value:"HH:mm:ss"},autoStart:{type:Boolean,value:!0}},data:{timeData:Object(a.c)(0),formattedTime:"0"},destroyed(){clearTimeout(this.tid),this.tid=null},methods:{start(){this.counting||(this.counting=!0,this.endTime=Date.now()+this.remain,this.tick())},pause(){this.counting=!1,clearTimeout(this.tid)},reset(){this.pause(),this.remain=this.data.time,this.setRemain(this.remain),this.data.autoStart&&this.start()},tick(){this.data.millisecond?this.microTick():this.macroTick()},microTick(){this.tid=r(()=>{this.setRemain(this.getRemain()),0!==this.remain&&this.microTick()})},macroTick(){this.tid=r(()=>{var t=this.getRemain();Object(a.a)(t,this.remain)&&0!==t||this.setRemain(t),0!==this.remain&&this.macroTick()})},getRemain(){return Math.max(this.endTime-Date.now(),0)},setRemain(t){this.remain=t;var i=Object(a.c)(t);this.data.useSlot&&this.$emit("change",i),this.setData({formattedTime:Object(a.b)(this.data.format,i)}),0===t&&(this.pause(),this.$emit("finish"))}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/count-down/index.js'});require("packages/goods-list/@vant/weapp/dist/count-down/index.js");$gwx3_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_2 || [];
function gz$gwx3_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWrapper']])
Z([3,'onOpened'])
Z([3,'onClosed'])
Z([3,'toggle'])
Z([3,'onOpen'])
Z([3,'onClose'])
Z([[7],[3,'closeOnClickOverlay']])
Z([a,[3,'position: absolute;'],[[7],[3,'popupStyle']]])
Z([[2,'?:'],[[7],[3,'transition']],[[7],[3,'duration']],[1,0]])
Z([[7],[3,'overlay']])
Z(z[7][1])
Z([[2,'?:'],[[2,'==='],[[7],[3,'direction']],[1,'down']],[1,'top'],[1,'bottom']])
Z([[7],[3,'rootPortal']])
Z([[7],[3,'safeAreaTabBar']])
Z([[7],[3,'showPopup']])
Z([[7],[3,'options']])
Z([3,'value'])
Z([3,'onOptionTap'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'dropdown-item__option']],[[8],'active',[[2,'==='],[[6],[[7],[3,'item']],[3,'value']],[[7],[3,'value']]]]]])
Z([1,true])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'value']],[[7],[3,'value']]])
Z([3,'c52920'])
Z([[7],[3,'activeColor']])
Z([3,'success'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_2=true;
var x=['./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_2_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
var e2=_mz(z,'a',['bind:after-enter',1,'bind:after-leave',1,'bind:close',2,'bind:enter',3,'bind:leave',4,'closeOnClickOverlay',5,'customStyle',6,'duration',7,'overlay',8,'overlayStyle',9,'position',10,'rootPortal',11,'safeAreaTabBar',12,'show',13],[],e,s,gg)
var b3=_v()
_(e2,b3)
var o4=function(o6,x5,f7,gg){
var h9=_mz(z,'b',['bind:tap',17,'class',1,'clickable',2,'data-option',3,'icon',4],[],o6,x5,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,22,o6,x5,gg)){o0.wxVkey=1
var cAB=_mz(z,'c',['class',23,'color',1,'name',2],[],o6,x5,gg)
_(o0,cAB)
}
o0.wxXCkey=1
o0.wxXCkey=3
_(f7,h9)
return f7
}
b3.wxXCkey=4
_2z(z,15,o4,e,s,gg,b3,'item','index','value')
var oBB=_n('slot')
_(e2,oBB)
_(t1,e2)
}
t1.wxXCkey=1
t1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'] = [$gwx3_XC_2, './packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'] = $gwx3_XC_2( './packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/dropdown-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/dropdown-item/index.js";define("packages/goods-list/@vant/weapp/dist/dropdown-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("LsEu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{LsEu:function(e,t,r){r.r(t);var a=r("NeL/"),o=r("py6f");Object(o.a)({classes:["item-title-class"],field:!0,relation:Object(a.b)("dropdown-menu",function(){this.updateDataFromParent()}),props:{value:{type:null,observer:"rerender"},title:{type:String,observer:"rerender"},disabled:Boolean,titleClass:{type:String,observer:"rerender"},options:{type:Array,value:[],observer:"rerender"},popupStyle:String,useBeforeToggle:{type:Boolean,value:!1},rootPortal:{type:Boolean,value:!1}},data:{transition:!0,showPopup:!1,showWrapper:!1,displayTitle:"",safeAreaTabBar:!1},methods:{rerender(){wx.nextTick(()=>{var e;null===(e=this.parent)||void 0===e||e.updateItemListData()})},updateDataFromParent(){if(this.parent){var{overlay:e,duration:t,activeColor:r,closeOnClickOverlay:a,direction:o,safeAreaTabBar:s}=this.parent.data;this.setData({overlay:e,duration:t,activeColor:r,closeOnClickOverlay:a,direction:o,safeAreaTabBar:s})}},onOpen(){this.$emit("open")},onOpened(){this.$emit("opened")},onClose(){this.$emit("close")},onClosed(){this.$emit("closed"),this.setData({showWrapper:!1})},onOptionTap(e){var{option:t}=e.currentTarget.dataset,{value:r}=t,a=this.data.value!==r;this.setData({showPopup:!1,value:r}),this.$emit("close"),this.rerender(),a&&this.$emit("change",r)},toggle(e,t){void 0===t&&(t={});var{showPopup:r}=this.data;"boolean"!=typeof e&&(e=!r),e!==r&&this.onBeforeToggle(e).then(r=>{var a;r&&(this.setData({transition:!t.immediate,showPopup:e}),e?null===(a=this.parent)||void 0===a||a.getChildWrapperStyle().then(e=>{this.setData({wrapperStyle:e,showWrapper:!0}),this.rerender()}):this.rerender())})},onBeforeToggle(e){var{useBeforeToggle:t}=this.data;return t?new Promise(t=>{this.$emit("before-toggle",{status:e,callback:e=>t(e)})}):Promise.resolve(!0)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/dropdown-item/index.js'});require("packages/goods-list/@vant/weapp/dist/dropdown-item/index.js");$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var aDB=_n('slot')
_(r,aDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'] = [$gwx3_XC_3, './packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'] = $gwx3_XC_3( './packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/dropdown-menu/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js";define("packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("3HJW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3HJW":function(e,t,a){a.r(t);var r=a("py6f"),i=a("NeL/"),o=a("6MKc"),d=[];Object(r.a)({field:!0,classes:["title-class"],relation:Object(i.a)("dropdown-item",function(){this.updateItemListData()}),props:{activeColor:{type:String,observer:"updateChildrenData"},overlay:{type:Boolean,value:!0,observer:"updateChildrenData"},zIndex:{type:Number,value:10},duration:{type:Number,value:200,observer:"updateChildrenData"},direction:{type:String,value:"down",observer:"updateChildrenData"},safeAreaTabBar:{type:Boolean,value:!1},closeOnClickOverlay:{type:Boolean,value:!0,observer:"updateChildrenData"},closeOnClickOutside:{type:Boolean,value:!0}},data:{itemListData:[]},beforeCreate(){var{windowHeight:e}=Object(o.e)();this.windowHeight=e,d.push(this)},destroyed(){d=d.filter(e=>e!==this)},methods:{updateItemListData(){this.setData({itemListData:this.children.map(e=>e.data)})},updateChildrenData(){this.children.forEach(e=>{e.updateDataFromParent()})},toggleItem(e){this.children.forEach((t,a)=>{var{showPopup:r}=t.data;a===e?t.toggle():r&&t.toggle(!1,{immediate:!0})})},close(){this.children.forEach(e=>{e.toggle(!1,{immediate:!0})})},getChildWrapperStyle(){var{zIndex:e,direction:t}=this.data;return Object(o.d)(this,".van-dropdown-menu").then(a=>{var{top:r=0,bottom:i=0}=a,d="down"===t?i:this.windowHeight-r,s="z-index: "+e+";";return s+="down"===t?"top: "+Object(o.a)(d)+";":"bottom: "+Object(o.a)(d)+";"})},onTitleTap(e){var{index:t}=e.currentTarget.dataset;this.children[t].data.disabled||(d.forEach(e=>{e&&e.data.closeOnClickOutside&&e!==this&&e.close()}),this.toggleItem(t))}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js'});require("packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js");$gwx3_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_4 || [];
function gz$gwx3_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'arrowDirection']])
Z([[7],[3,'border']])
Z([[7],[3,'center']])
Z([[7],[3,'clickable']])
Z([3,'custom-class van-field'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'leftIcon']])
Z([[7],[3,'isLink']])
Z([[7],[3,'required']])
Z([[7],[3,'size']])
Z([3,'margin-right: 12px;'])
Z([[7],[3,'titleWidth']])
Z([3,'left-icon'])
Z([3,'icon'])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'title'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__body']],[[4],[[5],[[7],[3,'type']]]]]])
Z([3,'onClickInput'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__control']],[[4],[[5],[[5],[[7],[3,'inputAlign']]],[1,'custom']]]]])
Z([3,'input'])
Z([[2,'==='],[[7],[3,'type']],[1,'textarea']])
Z(z[15])
Z([[7],[3,'showClear']])
Z([3,'onClear'])
Z([3,'van-field__clear-root van-field__icon-root'])
Z([[7],[3,'clearIcon']])
Z([3,'onClickIcon'])
Z([3,'van-field__icon-container'])
Z([[2,'||'],[[7],[3,'rightIcon']],[[7],[3,'icon']]])
Z([a,[3,'van-field__icon-root '],[[7],[3,'iconClass']]])
Z([3,'right-icon-class'])
Z(z[30])
Z([3,'right-icon'])
Z(z[13])
Z([3,'button'])
Z([[2,'&&'],[[7],[3,'showWordLimit']],[[7],[3,'maxlength']]])
Z([[7],[3,'errorMessage']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_4=true;
var x=['./packages/goods-list/@vant/weapp/dist/field/index.wxml','./textarea.wxml','./input.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_4_1()
var eFB=_mz(z,'van-cell',['arrowDirection',0,'border',1,'center',1,'clickable',2,'customClass',3,'customStyle',4,'icon',5,'isLink',6,'required',7,'size',8,'titleStyle',9,'titleWidth',10],[],e,s,gg)
var oJB=_mz(z,'slot',['name',12,'slot',1],[],e,s,gg)
_(eFB,oJB)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,14,e,s,gg)){bGB.wxVkey=1
}
else{bGB.wxVkey=2
var fKB=_mz(z,'slot',['name',16,'slot',1],[],e,s,gg)
_(bGB,fKB)
}
var cLB=_n('view')
_rz(z,cLB,'class',18,e,s,gg)
var cOB=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var oPB=_n('slot')
_rz(z,oPB,'name',21,e,s,gg)
_(cOB,oPB)
_(cLB,cOB)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,22,e,s,gg)){hMB.wxVkey=1
var lQB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,hMB,gg);
lQB.pop()
}
else{hMB.wxVkey=2
var aRB=e_[x[0]].j
_ic(x[2],e_,x[0],e,s,hMB,gg);
aRB.pop()
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,24,e,s,gg)){oNB.wxVkey=1
var tSB=_mz(z,'van-icon',['catch:touchstart',25,'class',1,'name',2],[],e,s,gg)
_(oNB,tSB)
}
var eTB=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,30,e,s,gg)){bUB.wxVkey=1
var oVB=_mz(z,'van-icon',['class',31,'customClass',1,'name',2],[],e,s,gg)
_(bUB,oVB)
}
var xWB=_n('slot')
_rz(z,xWB,'name',34,e,s,gg)
_(eTB,xWB)
var oXB=_n('slot')
_rz(z,oXB,'name',35,e,s,gg)
_(eTB,oXB)
bUB.wxXCkey=1
bUB.wxXCkey=3
_(cLB,eTB)
var fYB=_n('slot')
_rz(z,fYB,'name',36,e,s,gg)
_(cLB,fYB)
hMB.wxXCkey=1
oNB.wxXCkey=1
oNB.wxXCkey=3
_(eFB,cLB)
var oHB=_v()
_(eFB,oHB)
if(_oz(z,37,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(eFB,xIB)
if(_oz(z,38,e,s,gg)){xIB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
_(r,eFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/field/index.wxml'] = [$gwx3_XC_4, './packages/goods-list/@vant/weapp/dist/field/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/field/index.wxml'] = $gwx3_XC_4( './packages/goods-list/@vant/weapp/dist/field/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/field/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/field/index.js";define("packages/goods-list/@vant/weapp/dist/field/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("KF13",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{KF13:function(e,a,t){t.r(a);var i=t("6MKc"),l=t("py6f"),s={value:{type:String,observer(e){e!==this.value&&(this.setData({innerValue:e}),this.value=e)}},placeholder:String,placeholderStyle:String,placeholderClass:String,disabled:Boolean,maxlength:{type:Number,value:-1},cursorSpacing:{type:Number,value:50},autoFocus:Boolean,focus:Boolean,cursor:{type:Number,value:-1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean},r={type:{type:String,value:"text"},password:Boolean,confirmType:String,confirmHold:Boolean,alwaysEmbed:Boolean},o={autoHeight:Boolean,fixed:Boolean,showConfirmBar:{type:Boolean,value:!0},disableDefaultPadding:{type:Boolean,value:!0}};Object(l.a)({field:!0,classes:["input-class","right-icon-class","label-class"],props:Object.assign(Object.assign(Object.assign(Object.assign({},s),r),o),{size:String,icon:String,label:String,error:Boolean,center:Boolean,isLink:Boolean,leftIcon:String,rightIcon:String,autosize:null,required:Boolean,iconClass:String,clickable:Boolean,inputAlign:String,customStyle:String,errorMessage:String,arrowDirection:String,showWordLimit:Boolean,errorMessageAlign:String,readonly:{type:Boolean,observer:"setShowClear"},clearable:{type:Boolean,observer:"setShowClear"},clearTrigger:{type:String,value:"focus"},border:{type:Boolean,value:!0},titleWidth:{type:String,value:"6.2em"},clearIcon:{type:String,value:"clear"},extraEventParams:{type:Boolean,value:!1}}),data:{focused:!1,innerValue:"",showClear:!1},created(){this.value=this.data.value,this.setData({innerValue:this.value})},methods:{formatValue(e){var{maxlength:a}=this.data;return-1!==a&&e.length>a?e.slice(0,a):e},onInput(e){var{value:a=""}=e.detail||{},t=this.formatValue(a);return this.value=t,this.setShowClear(),this.emitChange(Object.assign(Object.assign({},e.detail),{value:t}))},onFocus(e){this.focused=!0,this.setShowClear(),this.$emit("focus",e.detail)},onBlur(e){this.focused=!1,this.setShowClear(),this.$emit("blur",e.detail)},onClickIcon(){this.$emit("click-icon")},onClickInput(e){this.$emit("click-input",e.detail)},onClear(){this.setData({innerValue:""}),this.value="",this.setShowClear(),Object(i.j)(()=>{this.emitChange({value:""}),this.$emit("clear","")})},onConfirm(e){var{value:a=""}=e.detail||{};this.value=a,this.setShowClear(),this.$emit("confirm",a)},setValue(e){this.value=e,this.setShowClear(),""===e&&this.setData({innerValue:""}),this.emitChange({value:e})},onLineChange(e){this.$emit("linechange",e.detail)},onKeyboardHeightChange(e){this.$emit("keyboardheightchange",e.detail)},emitChange(e){var a,{extraEventParams:t}=this.data;this.setData({value:e.value});var i=t?Object.assign(Object.assign({},e),{callback:e=>{a=e}}):e.value;return this.$emit("input",i),this.$emit("change",i),a},setShowClear(){var{clearable:e,readonly:a,clearTrigger:t}=this.data,{focused:i,value:l}=this,s=!1;e&&!a&&(s=!!l&&("always"===t||"focus"===t&&i));this.setData({showClear:s})},noop(){}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/field/index.js'});require("packages/goods-list/@vant/weapp/dist/field/index.js");$gwx3_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_5 || [];
function gz$gwx3_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[2,'!=='],[[7],[3,'info']],[1,'']]],[[7],[3,'dot']]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_5=true;
var x=['./packages/goods-list/@vant/weapp/dist/info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_5_1()
var h1B=_v()
_(r,h1B)
if(_oz(z,0,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/info/index.wxml'] = [$gwx3_XC_5, './packages/goods-list/@vant/weapp/dist/info/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/info/index.wxml'] = $gwx3_XC_5( './packages/goods-list/@vant/weapp/dist/info/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/info/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/info/index.js";define("packages/goods-list/@vant/weapp/dist/info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("0OkH",Object.assign({},require("~/v.js").modules,{"0OkH":function(r,e,t){t.r(e);var o=t("py6f");Object(o.a)({props:{dot:Boolean,info:null,customStyle:String}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/info/index.js'});require("packages/goods-list/@vant/weapp/dist/info/index.js");$gwx3_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_6 || [];
function gz$gwx3_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'search']],[[8],'withaction',[[2,'||'],[[7],[3,'showAction']],[[7],[3,'useActionSlot']]]]]],[3,' custom-class']])
Z([a,[3,'background: '],[[7],[3,'background']]])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'search__content']],[[4],[[5],[[7],[3,'shape']]]]]])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'onBlur'])
Z([3,'onChange'])
Z([3,'onClear'])
Z([3,'onClickInput'])
Z([3,'onSearch'])
Z([3,'onFocus'])
Z([1,false])
Z([3,'d324e field-class'])
Z([[7],[3,'clearIcon']])
Z([[7],[3,'clearTrigger']])
Z([[7],[3,'clearable']])
Z([3,'search'])
Z([[7],[3,'cursorSpacing']])
Z([3,'padding: 5px 10px 5px 0; background-color: transparent;'])
Z([[7],[3,'disabled']])
Z([[7],[3,'error']])
Z([[7],[3,'focus']])
Z([[7],[3,'inputAlign']])
Z([3,'input-class'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useLeftIconSlot']]],[[7],[3,'leftIcon']],[1,'']])
Z([[7],[3,'maxlength']])
Z([[7],[3,'placeholder']])
Z([[7],[3,'placeholderStyle']])
Z([[7],[3,'readonly']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useRightIconSlot']]],[[7],[3,'rightIcon']],[1,'']])
Z(z[17])
Z([[7],[3,'value']])
Z([[7],[3,'useLeftIconSlot']])
Z([3,'left-icon'])
Z(z[34])
Z([[7],[3,'useRightIconSlot']])
Z([3,'right-icon'])
Z(z[37])
Z([[2,'||'],[[7],[3,'showAction']],[[7],[3,'useActionSlot']]])
Z([3,'c2c649'])
Z([3,'c11c56'])
Z([3,'70'])
Z([[7],[3,'useActionSlot']])
Z([3,'action'])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_6=true;
var x=['./packages/goods-list/@vant/weapp/dist/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_6_1()
var c3B=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',2,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,3,e,s,gg)){a6B.wxVkey=1
}
else{a6B.wxVkey=2
var t7B=_n('slot')
_rz(z,t7B,'name',5,e,s,gg)
_(a6B,t7B)
}
var e8B=_mz(z,'a',['bind:blur',6,'bind:change',1,'bind:clear',2,'bind:click-input',3,'bind:confirm',4,'bind:focus',5,'border',6,'class',7,'clearIcon',8,'clearTrigger',9,'clearable',10,'confirmType',11,'cursorSpacing',12,'customStyle',13,'disabled',14,'error',15,'focus',16,'inputAlign',17,'inputClass',18,'leftIcon',19,'maxlength',20,'placeholder',21,'placeholderStyle',22,'readonly',23,'rightIcon',24,'type',25,'value',26],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,33,e,s,gg)){b9B.wxVkey=1
var xAC=_mz(z,'slot',['name',34,'slot',1],[],e,s,gg)
_(b9B,xAC)
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,36,e,s,gg)){o0B.wxVkey=1
var oBC=_mz(z,'slot',['name',37,'slot',1],[],e,s,gg)
_(o0B,oBC)
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(l5B,e8B)
a6B.wxXCkey=1
_(c3B,l5B)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,39,e,s,gg)){o4B.wxVkey=1
var fCC=_mz(z,'view',['class',40,'hoverClass',1,'hoverStayTime',2],[],e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,43,e,s,gg)){cDC.wxVkey=1
var hEC=_n('slot')
_rz(z,hEC,'name',44,e,s,gg)
_(cDC,hEC)
}
else{cDC.wxVkey=2
}
cDC.wxXCkey=1
_(o4B,fCC)
}
o4B.wxXCkey=1
_(r,c3B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/search/index.wxml'] = [$gwx3_XC_6, './packages/goods-list/@vant/weapp/dist/search/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/search/index.wxml'] = $gwx3_XC_6( './packages/goods-list/@vant/weapp/dist/search/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/search/index.js";define("packages/goods-list/@vant/weapp/dist/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("k83E",Object.assign({},require("~/v.js").modules,{k83E:function(e,t,a){a.r(t);var l=a("py6f"),i=a("ECkf");Object(l.a)({field:!0,classes:["field-class","input-class","cancel-class"],props:{value:{type:String,value:""},label:String,focus:Boolean,error:Boolean,disabled:Boolean,readonly:Boolean,inputAlign:String,showAction:Boolean,useActionSlot:Boolean,useLeftIconSlot:Boolean,useRightIconSlot:Boolean,leftIcon:{type:String,value:"search"},rightIcon:String,placeholder:String,placeholderStyle:String,actionText:{type:String,value:"取消"},background:{type:String,value:"#ffffff"},maxlength:{type:Number,value:-1},shape:{type:String,value:"square"},clearable:{type:Boolean,value:!0},clearTrigger:{type:String,value:"focus"},clearIcon:{type:String,value:"clear"},cursorSpacing:{type:Number,value:0}},methods:{onChange(e){Object(i.d)()&&this.setData({value:e.detail}),this.$emit("change",e.detail)},onCancel(){setTimeout(()=>{Object(i.d)()&&this.setData({value:""}),this.$emit("cancel"),this.$emit("change","")},200)},onSearch(e){this.$emit("search",e.detail)},onFocus(e){this.$emit("focus",e.detail)},onBlur(e){this.$emit("blur",e.detail)},onClear(e){this.$emit("clear",e.detail)},onClickInput(e){this.$emit("click-input",e.detail)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/search/index.js'});require("packages/goods-list/@vant/weapp/dist/search/index.js");$gwx3_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_7 || [];
function gz$gwx3_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_7=true;
var x=['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_7_1()
var cGC=_n('slot')
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/sticky/index.wxml'] = [$gwx3_XC_7, './packages/goods-list/@vant/weapp/dist/sticky/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/sticky/index.wxml'] = $gwx3_XC_7( './packages/goods-list/@vant/weapp/dist/sticky/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/sticky/index.js";define("packages/goods-list/@vant/weapp/dist/sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("AlC/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"AlC/":function(e,t,r){r.r(t);var o=r("6MKc"),i=r("py6f"),a=r("6S0u");function s(e){var{vanPageScroller:t=[]}=Object(o.c)();t.forEach(t=>{"function"==typeof t&&t(e)})}var l;Object(i.a)({props:{zIndex:{type:Number,value:99},offsetTop:{type:Number,value:0,observer:"onScroll"},disabled:{type:Boolean,observer:"onScroll"},container:{type:null,observer:"onScroll"},scrollTop:{type:null,observer(e){this.onScroll({scrollTop:e})}}},mixins:[(l=function(e){null==this.data.scrollTop&&this.onScroll(e)},Behavior({attached(){var e=Object(o.c)();if(Object(o.g)(e)){var t=l.bind(this),{vanPageScroller:r=[]}=e;Object(a.c)(e.onPageScroll)&&e.onPageScroll!==s&&r.push(e.onPageScroll.bind(e)),r.push(t),e.vanPageScroller=r,e.onPageScroll=s,this._scroller=t}},detached(){var e=Object(o.c)();if(Object(o.g)(e)&&Object(o.g)(e.vanPageScroller)){var{vanPageScroller:t}=e,r=t.findIndex(e=>e===this._scroller);r>-1&&e.vanPageScroller.splice(r,1),this._scroller=void 0}}}))],data:{height:0,fixed:!1,transform:0},mounted(){this.onScroll()},methods:{onScroll(e){var{scrollTop:t}=void 0===e?{}:e,{container:r,offsetTop:i,disabled:s}=this.data;s?this.setDataAfterDiff({fixed:!1,transform:0}):(this.scrollTop=t||this.scrollTop,"function"!=typeof r?Object(o.d)(this,".van-sticky").then(e=>{Object(a.b)(e)&&(e.width||e.height)&&(i>=e.top?(this.setDataAfterDiff({fixed:!0,height:e.height}),this.transform=0):this.setDataAfterDiff({fixed:!1}))}):Promise.all([Object(o.d)(this,".van-sticky"),this.getContainerRect()]).then(e=>{var[t,r]=e;i+t.height>r.height+r.top?this.setDataAfterDiff({fixed:!1,transform:r.height-t.height}):i>=t.top?this.setDataAfterDiff({fixed:!0,height:t.height,transform:0}):this.setDataAfterDiff({fixed:!1,transform:0})}).catch(()=>{}))},setDataAfterDiff(e){wx.nextTick(()=>{var t=Object.keys(e).reduce((t,r)=>(e[r]!==this.data[r]&&(t[r]=e[r]),t),{});Object.keys(t).length>0&&this.setData(t),this.$emit("scroll",{scrollTop:this.scrollTop,isFixed:e.fixed||this.data.fixed})})},getContainerRect(){var e=this.data.container();return e?new Promise(t=>e.boundingClientRect(t).exec()):Promise.reject(new Error("not found container"))}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/sticky/index.js'});require("packages/goods-list/@vant/weapp/dist/sticky/index.js");$gwx3_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_8 || [];
function gz$gwx3_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldRender']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_8=true;
var x=['./packages/goods-list/@vant/weapp/dist/tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_8_1()
var lIC=_v()
_(r,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
var aJC=_n('slot')
_(lIC,aJC)
}
lIC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/tab/index.wxml'] = [$gwx3_XC_8, './packages/goods-list/@vant/weapp/dist/tab/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/tab/index.wxml'] = $gwx3_XC_8( './packages/goods-list/@vant/weapp/dist/tab/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/tab/index.js";define("packages/goods-list/@vant/weapp/dist/tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ecUl",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ecUl:function(e,t,a){a.r(t);var r=a("NeL/"),i=a("py6f");Object(i.a)({relation:Object(r.b)("tabs"),props:{dot:{type:Boolean,observer:"update"},info:{type:null,observer:"update"},title:{type:String,observer:"update"},disabled:{type:Boolean,observer:"update"},titleStyle:{type:String,observer:"update"},name:{type:null,value:""}},data:{active:!1},methods:{getComputedName(){return""!==this.data.name?this.data.name:this.index},updateRender(e,t){var{data:a}=t;this.inited=this.inited||e,this.setData({active:e,shouldRender:this.inited||!a.lazyRender,shouldShow:e||a.animated})},update(){this.parent&&this.parent.updateTabs()}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/tab/index.js'});require("packages/goods-list/@vant/weapp/dist/tab/index.js");$gwx3_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_9 || [];
function gz$gwx3_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'tabs']]]])
Z([3,'onTouchScroll'])
Z([[7],[3,'container']])
Z([[2,'!'],[[7],[3,'sticky']]])
Z([[7],[3,'offsetTop']])
Z([[7],[3,'zIndex']])
Z([a,[[2,'+'],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'tabs--']]],[[7],[3,'type']]],[3,' '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs__wrap']],[[8],'scrollable',[[7],[3,'scrollable']]]]],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'line']],[[7],[3,'border']]],[1,'van-hairline--top-bottom'],[1,'']],[3,' wrap-class']])
Z([3,'nav-left'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs__nav']],[[4],[[5],[[5],[[7],[3,'type']]],[[8],'complete',[[2,'!'],[[7],[3,'ellipsis']]]]]]]],[3,' nav-class']])
Z([[12],[[6],[[7],[3,'computed']],[3,'navStyle']],[[5],[[5],[[7],[3,'color']]],[[7],[3,'type']]]])
Z([[2,'==='],[[7],[3,'type']],[1,'line']])
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'onTap'])
Z([a,[[12],[[6],[[7],[3,'computed']],[3,'tabClass']],[[5],[[5],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[7],[3,'ellipsis']]]],z[6][2],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tab']],[[9],[[9],[[8],'active',[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[8],'disabled',[[6],[[7],[3,'item']],[3,'disabled']]]],[[8],'complete',[[2,'!'],[[7],[3,'ellipsis']]]]]]]])
Z([[7],[3,'index']])
Z([[12],[[6],[[7],[3,'computed']],[3,'tabStyle']],[[5],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'active',[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[8],'ellipsis',[[7],[3,'ellipsis']]]],[[8],'color',[[7],[3,'color']]]],[[8],'type',[[7],[3,'type']]]],[[8],'disabled',[[6],[[7],[3,'item']],[3,'disabled']]]],[[8],'titleActiveColor',[[7],[3,'titleActiveColor']]]],[[8],'titleInactiveColor',[[7],[3,'titleInactiveColor']]]],[[8],'swipeThreshold',[[7],[3,'swipeThreshold']]]],[[8],'scrollable',[[7],[3,'scrollable']]]]]])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'info']],[1,null]],[[6],[[7],[3,'item']],[3,'dot']]])
Z([3,'e2ec2'])
Z([[6],[[7],[3,'item']],[3,'dot']])
Z([[6],[[7],[3,'item']],[3,'info']])
Z([3,'nav-right'])
Z([3,'onTouchEnd'])
Z(z[22])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'fbd3a'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_9=true;
var x=['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_9_1()
var eLC=_n('view')
_rz(z,eLC,'class',0,e,s,gg)
var bMC=_mz(z,'b',['bind:scroll',1,'container',1,'disabled',2,'offsetTop',3,'zIndex',4],[],e,s,gg)
var oNC=_n('view')
_rz(z,oNC,'class',6,e,s,gg)
var xOC=_n('slot')
_rz(z,xOC,'name',7,e,s,gg)
_(oNC,xOC)
var oPC=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,10,e,s,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(oPC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_mz(z,'view',['bind:tap',13,'class',1,'data-index',2,'style',3],[],cUC,oTC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,17,cUC,oTC,gg)){tYC.wxVkey=1
var eZC=_mz(z,'a',['customClass',18,'dot',1,'info',2],[],cUC,oTC,gg)
_(tYC,eZC)
}
tYC.wxXCkey=1
tYC.wxXCkey=3
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=4
_2z(z,11,hSC,e,s,gg,cRC,'item','index','index')
fQC.wxXCkey=1
_(oNC,oPC)
var b1C=_n('slot')
_rz(z,b1C,'name',21,e,s,gg)
_(oNC,b1C)
_(bMC,oNC)
_(eLC,bMC)
var o2C=_mz(z,'view',['bind:touchcancel',22,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4],[],e,s,gg)
var x3C=_n('slot')
_(o2C,x3C)
_(eLC,o2C)
_(r,eLC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/tabs/index.wxml'] = [$gwx3_XC_9, './packages/goods-list/@vant/weapp/dist/tabs/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/tabs/index.wxml'] = $gwx3_XC_9( './packages/goods-list/@vant/weapp/dist/tabs/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/tabs/index.js";define("packages/goods-list/@vant/weapp/dist/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("XHQJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XHQJ:function(t,e,i){i.r(e);var s=i("py6f");var a=Behavior({methods:{resetTouchStatus(){this.direction="",this.deltaX=0,this.deltaY=0,this.offsetX=0,this.offsetY=0},touchStart(t){this.resetTouchStatus();var e=t.touches[0];this.startX=e.clientX,this.startY=e.clientY},touchMove(t){var e,i,s=t.touches[0];this.deltaX=s.clientX-this.startX,this.deltaY=s.clientY-this.startY,this.offsetX=Math.abs(this.deltaX),this.offsetY=Math.abs(this.deltaY),this.direction=this.direction||(e=this.offsetX,i=this.offsetY,e>i&&e>10?"horizontal":i>e&&i>10?"vertical":"")}}}),r=i("6MKc"),n=i("6S0u"),h=i("NeL/");Object(s.a)({mixins:[a],classes:["nav-class","tab-class","tab-active-class","line-class","wrap-class"],relation:Object(h.a)("tab",function(){this.updateTabs()}),props:{sticky:Boolean,border:Boolean,swipeable:Boolean,titleActiveColor:String,titleInactiveColor:String,color:String,animated:{type:Boolean,observer(){this.children.forEach((t,e)=>t.updateRender(e===this.data.currentIndex,this))}},lineWidth:{type:null,value:40,observer:"resize"},lineHeight:{type:null,value:-1},active:{type:null,value:0,observer(t){t!==this.getCurrentName()&&this.setCurrentIndexByName(t)}},type:{type:String,value:"line"},ellipsis:{type:Boolean,value:!0},duration:{type:Number,value:.3},zIndex:{type:Number,value:1},swipeThreshold:{type:Number,value:5,observer(t){this.setData({scrollable:this.children.length>t||!this.data.ellipsis})}},offsetTop:{type:Number,value:0},lazyRender:{type:Boolean,value:!0},useBeforeChange:{type:Boolean,value:!1}},data:{tabs:[],scrollLeft:0,scrollable:!1,currentIndex:0,container:null,skipTransition:!0,scrollWithAnimation:!1,lineOffsetLeft:0,inited:!1},mounted(){Object(r.m)(()=>{this.swiping=!0,this.setData({container:()=>this.createSelectorQuery().select(".van-tabs")}),this.resize(),this.scrollIntoView()})},methods:{updateTabs(){var{children:t=[],data:e}=this;this.setData({tabs:t.map(t=>t.data),scrollable:this.children.length>e.swipeThreshold||!e.ellipsis}),this.setCurrentIndexByName(e.active||this.getCurrentName())},trigger(t,e){var{currentIndex:i}=this.data,s=this.getChildData(i,e);Object(n.b)(s)&&this.$emit(t,s)},onTap(t){var{index:e}=t.currentTarget.dataset,i=this.children[e];i.data.disabled?this.trigger("disabled",i):this.onBeforeChange(e).then(()=>{this.setCurrentIndex(e),Object(r.j)(()=>{this.trigger("click")})})},setCurrentIndexByName(t){var{children:e=[]}=this,i=e.filter(e=>e.getComputedName()===t);i.length&&this.setCurrentIndex(i[0].index)},setCurrentIndex(t){var{data:e,children:i=[]}=this;if(!(!Object(n.b)(t)||t>=i.length||t<0))if(Object(r.f)(this,()=>{i.forEach((e,i)=>{var s=i===t;s===e.data.active&&e.inited||e.updateRender(s,this)})}),t!==e.currentIndex){var s=null!==e.currentIndex;this.setData({currentIndex:t}),Object(r.m)(()=>{this.resize(),this.scrollIntoView()}),Object(r.j)(()=>{this.trigger("input"),s&&this.trigger("change")})}else e.inited||this.resize()},getCurrentName(){var t=this.children[this.data.currentIndex];if(t)return t.getComputedName()},resize(){if("line"===this.data.type){var{currentIndex:t,ellipsis:e,skipTransition:i}=this.data;Promise.all([Object(r.b)(this,".van-tab"),Object(r.d)(this,".van-tabs__line")]).then(s=>{var[a=[],r]=s,n=a[t];if(null!=n){var h=a.slice(0,t).reduce((t,e)=>t+e.width,0);h+=(n.width-r.width)/2+(e?0:8),this.setData({lineOffsetLeft:h,inited:!0}),this.swiping=!0,i&&setTimeout(()=>{this.setData({skipTransition:!1})},this.data.duration)}})}},scrollIntoView(){var{currentIndex:t,scrollable:e,scrollWithAnimation:i}=this.data;e&&Promise.all([Object(r.b)(this,".van-tab"),Object(r.d)(this,".van-tabs__nav")]).then(e=>{var[s,a]=e,n=s[t],h=s.slice(0,t).reduce((t,e)=>t+e.width,0);this.setData({scrollLeft:h-(a.width-n.width)/2}),i||Object(r.j)(()=>{this.setData({scrollWithAnimation:!0})})})},onTouchScroll(t){this.$emit("scroll",t.detail)},onTouchStart(t){this.data.swipeable&&(this.swiping=!0,this.touchStart(t))},onTouchMove(t){this.data.swipeable&&this.swiping&&this.touchMove(t)},onTouchEnd(){if(this.data.swipeable&&this.swiping){var{direction:t,deltaX:e,offsetX:i}=this;if("horizontal"===t&&i>=50){var s=this.getAvaiableTab(e);-1!==s&&this.onBeforeChange(s).then(()=>this.setCurrentIndex(s))}this.swiping=!1}},getAvaiableTab(t){for(var{tabs:e,currentIndex:i}=this.data,s=t>0?-1:1,a=s;i+a<e.length&&i+a>=0;a+=s){var r=i+a;if(r>=0&&r<e.length&&e[r]&&!e[r].disabled)return r}return-1},onBeforeChange(t){var{useBeforeChange:e}=this.data;return e?new Promise((e,i)=>{this.$emit("before-change",Object.assign(Object.assign({},this.getChildData(t)),{callback:t=>t?e():i()}))}):Promise.resolve()},getChildData(t,e){var i=e||this.children[t];if(Object(n.b)(i))return{index:i.index,name:i.getComputedName(),title:i.data.title}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/tabs/index.js'});require("packages/goods-list/@vant/weapp/dist/tabs/index.js");$gwx3_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_10 || [];
function gz$gwx3_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'c7af16'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_10=true;
var x=['./packages/goods-list/@vant/weapp/dist/tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_10_1()
var f5C=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h7C=_n('slot')
_(f5C,h7C)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,2,e,s,gg)){c6C.wxVkey=1
var o8C=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(c6C,o8C)
}
c6C.wxXCkey=1
c6C.wxXCkey=3
_(r,f5C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/tag/index.wxml'] = [$gwx3_XC_10, './packages/goods-list/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/tag/index.wxml'] = $gwx3_XC_10( './packages/goods-list/@vant/weapp/dist/tag/index.wxml' );
	;__wxRoute = "packages/goods-list/@vant/weapp/dist/tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/@vant/weapp/dist/tag/index.js";define("packages/goods-list/@vant/weapp/dist/tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/@vant/weapp/dist/tag/index.js'});require("packages/goods-list/@vant/weapp/dist/tag/index.js");$gwx3_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_11 || [];
function gz$gwx3_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRootTap'])
Z([3,'c34be9'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'goodsOpt']],[3,'layoutOpt']],[3,'type']],[1,'list']],[1,'; background: #fff'],[1,'; background: linear-gradient(180deg, #FFF 20vh, #F5F5F5 50vh)']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b9-1']])
Z([3,'b9-2'])
Z([1,4])
Z(z[3])
Z([3,'b9-3'])
Z(z[3])
Z([1,true])
Z([3,'b9-4'])
Z([[2,'!'],[[7],[3,'isEmpty']]])
Z(z[3])
Z([3,'ALL_GOODS_CONFIG'])
Z([3,'b9-5'])
Z(z[9])
Z([3,'van-toast'])
Z([3,'van-notify'])
Z([1,5])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'protocolIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_11=true;
var x=['./packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_11_1()
var o0C=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var aBD=_n('a')
var tCD=_v()
_(aBD,tCD)
if(_oz(z,3,e,s,gg)){tCD.wxVkey=1
var oFD=_mz(z,'i',['rmId',4,'shareFrom',1],[],e,s,gg)
_(tCD,oFD)
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,6,e,s,gg)){eDD.wxVkey=1
var xGD=_n('g')
_rz(z,xGD,'rmId',7,e,s,gg)
_(eDD,xGD)
}
var bED=_v()
_(aBD,bED)
if(_oz(z,8,e,s,gg)){bED.wxVkey=1
var oHD=_mz(z,'h',['isShowLayoutChange',9,'rmId',1],[],e,s,gg)
_(bED,oHD)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
eDD.wxXCkey=1
eDD.wxXCkey=3
bED.wxXCkey=1
bED.wxXCkey=3
_(o0C,aBD)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,11,e,s,gg)){lAD.wxVkey=1
var fID=_v()
_(lAD,fID)
if(_oz(z,12,e,s,gg)){fID.wxVkey=1
var cJD=_mz(z,'j',['pageType',13,'rmId',1],[],e,s,gg)
_(fID,cJD)
}
fID.wxXCkey=1
fID.wxXCkey=3
}
else{lAD.wxVkey=2
}
var hKD=_n('k')
_rz(z,hKD,'id',16,e,s,gg)
_(o0C,hKD)
var oLD=_n('l')
_rz(z,oLD,'id',17,e,s,gg)
_(o0C,oLD)
var cMD=_n('e')
_rz(z,cMD,'source',18,e,s,gg)
_(o0C,cMD)
var oND=_n('f')
_(o0C,oND)
var lOD=_n('d')
_(o0C,lOD)
var aPD=_n('c')
_(o0C,aPD)
var tQD=_mz(z,'b',['noAutoAuth',19,'zIndex',1],[],e,s,gg)
_(o0C,tQD)
lAD.wxXCkey=1
lAD.wxXCkey=3
_(r,o0C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml'] = [$gwx3_XC_11, './packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml'];else __wxAppCode__['packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml'] = $gwx3_XC_11( './packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.js";define("packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("E8vb",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{E8vb:function(t,e,r){r.r(e);var s=r("7/pW"),o=r("VmHG");Object(s.a)({data:{protocolIndex:10001,noAutoAuth:!1},attached(){Object(o.d)(this,["isEmpty","goodsOpt"]),Object(o.b)(this,["setVal","fetchProductList","handleRootTap"])}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.js'});require("packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.js");$gwx3_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_12 || [];
function gz$gwx3_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'c964a4'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-1']]]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b9-1'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-10']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-10'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-0']]])
Z(z[5])
Z(z[6])
Z([3,'b9-0'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-13']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-13'])
Z(z[3])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-6']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-6'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-7']]]])
Z(z[5])
Z([1,false])
Z(z[6])
Z([3,'b9-7'])
Z(z[27])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-8']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-8'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-12']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-12'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-9']]]])
Z(z[5])
Z([1,true])
Z(z[6])
Z([3,'b9-9'])
Z(z[5])
Z([3,'van-toast'])
Z(z[41])
Z(z[5])
Z([3,'van-dialog'])
Z(z[41])
Z(z[5])
Z(z[45])
Z(z[5])
Z(z[48])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_12=true;
var x=['./packages/goods-list/all/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_12_1()
var bSD=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'style',2,e,s,gg)
var xUD=_n('view')
_rz(z,xUD,'class',3,e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,4,e,s,gg)){oVD.wxVkey=1
var oZD=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(oVD,oZD)
}
var fWD=_v()
_(xUD,fWD)
if(_oz(z,8,e,s,gg)){fWD.wxVkey=1
var c1D=_mz(z,'d',['bind:_init',9,'nr',1,'rmId',2],[],e,s,gg)
_(fWD,c1D)
}
var cXD=_v()
_(xUD,cXD)
if(_oz(z,12,e,s,gg)){cXD.wxVkey=1
var o2D=_mz(z,'e',['bind:_init',13,'nr',1,'rmId',2],[],e,s,gg)
_(cXD,o2D)
}
var hYD=_v()
_(xUD,hYD)
if(_oz(z,16,e,s,gg)){hYD.wxVkey=1
var l3D=_mz(z,'f',['bind:_init',17,'nr',1,'rmId',2],[],e,s,gg)
_(hYD,l3D)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
fWD.wxXCkey=1
fWD.wxXCkey=3
cXD.wxXCkey=1
cXD.wxXCkey=3
hYD.wxXCkey=1
hYD.wxXCkey=3
_(oTD,xUD)
var a4D=_n('view')
_rz(z,a4D,'class',20,e,s,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,21,e,s,gg)){t5D.wxVkey=1
var o0D=_mz(z,'g',['bind:_init',22,'nr',1,'rmId',2],[],e,s,gg)
_(t5D,o0D)
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,25,e,s,gg)){e6D.wxVkey=1
var fAE=_mz(z,'h',['bind:_init',26,'needBindRelation',1,'nr',2,'rmId',3,'showGoodsDetail',4],[],e,s,gg)
_(e6D,fAE)
}
var b7D=_v()
_(a4D,b7D)
if(_oz(z,31,e,s,gg)){b7D.wxVkey=1
var cBE=_mz(z,'i',['bind:_init',32,'nr',1,'rmId',2],[],e,s,gg)
_(b7D,cBE)
}
var o8D=_v()
_(a4D,o8D)
if(_oz(z,35,e,s,gg)){o8D.wxVkey=1
var hCE=_mz(z,'j',['bind:_init',36,'nr',1,'rmId',2],[],e,s,gg)
_(o8D,hCE)
}
var x9D=_v()
_(a4D,x9D)
if(_oz(z,39,e,s,gg)){x9D.wxVkey=1
var oDE=_mz(z,'k',['bind:_init',40,'cloudExcluded',1,'nr',2,'rmId',3],[],e,s,gg)
_(x9D,oDE)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
e6D.wxXCkey=1
e6D.wxXCkey=3
b7D.wxXCkey=1
b7D.wxXCkey=3
o8D.wxXCkey=1
o8D.wxXCkey=3
x9D.wxXCkey=1
x9D.wxXCkey=3
_(oTD,a4D)
var cEE=_mz(z,'l',['bind:_init',44,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oTD,cEE)
var oFE=_mz(z,'m',['bind:_init',47,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oTD,oFE)
var lGE=_mz(z,'b',['bind:_init',50,'id',1],[],e,s,gg)
_(oTD,lGE)
var aHE=_mz(z,'c',['bind:_init',52,'id',1],[],e,s,gg)
_(oTD,aHE)
_(bSD,oTD)
_(r,bSD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/all/index.wxml'] = [$gwx3_XC_12, './packages/goods-list/all/index.wxml'];else __wxAppCode__['packages/goods-list/all/index.wxml'] = $gwx3_XC_12( './packages/goods-list/all/index.wxml' );
	;__wxRoute = "packages/goods-list/all/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/all/index.js";define("packages/goods-list/all/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("BKzg",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{AiY9:function(e,a){},BKzg:function(e,a,t){t.r(a);t("EzHl"),t("HPig")},EYwr:function(e,a){},GZxp:function(e,a){},JIO9:function(e,a,t){t.d(a,"a",function(){return S});var i=t("+I+c"),n=t("Fcif"),o=t("9ZMt"),s=t("US/N"),r=t("hHpg"),l=t("xers"),c=t.n(l),d=t("w2Y9"),u=t.n(d),p=t("tuFO"),g=t.n(p),m=t("ONqW"),v=e=>{var{videoDynamicParams:a,linkTitle:t}=e;return Object(n.a)({},a,{image_url:null==e?void 0:e.imageUrl,link_title:t})},f=t("YeA1"),h=t("7WUL"),b=t("tmLU"),O=(t("4jn8"),t("2wjL")),j=t("R18q"),_=o.default.getApp();function y(e){var a=_.getKdtId();Object(b.c)({navigatePath:"retail-shelf",navigateCb:t=>{setTimeout(()=>{j.a.mark.start("retail_shelf_init_"+_.globalData.shelfParams.mode),j.a.mark.start("retail_shelf_config");var i="/"+e+"&prefetchKey="+t+"&prefetchKdtId="+a;o.default.$native.navigateTo({url:i})},150)},prefetchCb:()=>{var a,{mode:t,filter:i}=O.a.getAll(e)||{};return 0!==t||i?Promise.reject():(a={mode:t},Object(s.default)({path:"retail/h5/miniprogram/shelf-config/getFirstLevelConfigs",method:"POST",data:Object(n.a)({},a,{useSwitch:"v2",supportUnavailableGoods:2})}))}})}var k=(e,a)=>{o.default.$native.getSetting({success:t=>{var i=t.authSetting["scope.userLocation"];void 0===i||!0===i?o.default.$native.getLocation({type:"gcj02",fail:()=>{null!=a&&a.handleShowAuthDialog&&a.handleShowAuthDialog()},success:()=>{y(e)}}):!1===i&&y(e)}})},w=(e,a)=>{var{linkType:t,linkUrl:i}=e;[h.c.SELF,h.c.TAKEOUT,h.c.SaleToday,h.c.SaleAdvance].includes(t)?(_.globalData.shelfParams={mode:h.d[t]},k(h.e[t],a)):[h.c.SCAN_GO,h.c.FREE_GO].includes(t)?(j.a.mark.start("scan_order_decorate"),o.default.navigate({url:"/"+i})):[h.c.SHELF_GOODS,h.c.SHELF_GROUP].includes(t)?(e=>{var{linkId:a,linkType:t,alias:i,extraData:n={}}=e,o="shelf_goods"===t,s=((e,a,t)=>e&&a&&t?a.includes(1)&&t.includes(1)?0:1:0)(o,n[o?"groupSupportDeliveryType":"deliveryType"],o?n.goodSupportDeliveryType:[1,2,3]),r={mode:s};_.globalData.shelfParams={mode:s},"shelf_goods"===t&&Object.assign(r,{fromShared:1,sharedGoodsIdProp:a,sharedGoodsAliasProp:i}),k(u.a.add(h.f,r))})(e):t===h.c.WX_SCAN_CODE&&(_.logger&&_.logger.log({et:"custom",ei:"click_wx_scan_code",en:"点击扫一扫链接"}),wx.scanCode({success:e=>{e.path?(Object(r.a)({type:"success",message:"识别成功，正在跳转",duration:0}),wx.navigateTo({url:"/"+e.path,complete:()=>{r.a.clear()}})):r.a.fail("仅能扫此商家桌码/店铺码哦")},fail:()=>{r.a.error("识别失败")}}))},C=["type"],T=["/pages/home/dashboard/index","/pages/goods/cart/index","/pages/usercenter/dashboard/index","/pages-retail/usercenter/dashboard-v2/index"],x=e=>{e&&o.default.navigate({url:e})},S=function(e,a){void 0===a&&(a={});var{dmc:t}=Object(f.a)(),{type:l=""}=e,d="",p=!1,{alias:b,linkType:O="",linkId:j="",linkUrl:_="",linkTitle:y="",extraData:k={},query:S={},goodsAlias:L}=e,{kdtId:P,banner_id:A,imageUrl:I,goodsPreloadOpt:D,title:U}=a,G={kdt_id:P},M={};if(A&&(M.banner_id=A),"chat"===(l=O||l));else if("homepage"===l)t.switchTab("Home",Object(n.a)({},M,G)).catch(()=>{t.navigate("Home",Object(n.a)({},M,G))});else if("goods"===l&&b){var{image:$={}}=D||{};t.navigate("GoodsDetail",Object(n.a)({alias:b},S,M),{bizParams:{alias:b,image:{url:I||$.url,width:$.width,height:$.height},title:U}})}else if("feature"===l&&b)t.navigate("Feature",Object(n.a)({alias:b},M));else if("tag"===l){var q=b?{alias:b}:u.a.getAll(_);q.alias&&t.navigate("GoodsTag",Object(n.a)({alias:q.alias,title:y},M))}else if("cart"===l)t.switchTab("Cart",Object(n.a)({},M,G)).catch(()=>{t.navigate("Cart",Object(n.a)({},M,G))});else if("usercenter"===l)t.switchTab("Usercenter",Object(n.a)({},M,G)).catch(()=>{t.navigate("Usercenter",Object(n.a)({},M,G))});else if("shopnote"===l)t.switchTab("Shopnote",Object(n.a)({},M,G)).catch(()=>{t.navigate("Shopnote",Object(n.a)({},M,G))});else if("allgoods"===l)t.navigate("AllGoodsList",Object(n.a)({title:y},M));else if("coupon"===l)t.navigate("CouponDetail",Object(n.a)({id:e.link_id||e.linkId,type:7===(e.coupon_type||e.couponType)?"promocard":""},M));else if("point_card"===l)x("/packages/pointstore/goods-details/index?goods_id="+e.pointGoodsId+"&"+A+"="+A);else if("pointsstore"===l)t.navigate("PointGoodsList",Object(n.a)({},M,G));else if("seckill"===l)t.navigate("Seckill",Object(n.a)({alias:b},L?{goodsAlias:L}:{},M));else if("bargain"===l)t.navigate("GoodsDetail",Object(n.a)({alias:b,umpType:e.umpType||"",activityId:e.activityId},M));else if("paidcolumn"===l)t.navigate("PaidContentColumn",Object(n.a)({alias:b},M));else if("paidcontent"===l)t.navigate("PaidContentContent",Object(n.a)({alias:b},M));else if("mypaidcontent"===l)t.navigate("PaidContentList",Object(n.a)({},M,G));else if("paidlive"===l)t.navigate("PaidContentLive",Object(n.a)({alias:b},M));else if("allcourse"===l)t.navigate("EduGoodsList",Object(n.a)({},M,G));else if("course"===l||"educourse"===l||"allofflinecourse"===l||"eduappointment"===l||"course_group"===l||"course_category"===l||"edumoments"===l){var E=_.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5");t.navigate("EduWebview",Object(n.a)({targetUrl:E},M))}else if("link"===l){var{linkUrl:F}=e;F&&/mp.weixin.qq.com\/s/.test(F)&&t.navigate("CommonWebview",Object(n.a)({src:F},M))}else if("weapplink"===l&&"1"===k.linkType){"/"!==(d=k.myWeappLink)[0]&&(d="/"+d);var R=d.split("?")[0];if(T.indexOf(R)>-1&&(p=!0),0===(d=u.a.remove(d,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var W=u.a.getAll(d);if(W.weappSharePath){var N=decodeURIComponent(W.weappSharePath);N=u.a.remove(N,"shopAutoEnter"),W.weappSharePath=N,d=u.a.add("/pages/common/blank-page/index",W)}}if(!c()(a)&&!p){var{banner_id:K}=a;d=u.a.add(d,{banner_id:K})}o.default.navigate({url:d}).catch(()=>{wx.reLaunch({url:d})})}else if("weapplink"===l&&"2"===k.linkType)+k.useShortLink||+k.use_short_link?o.default.$native.navigateToMiniProgram({shortLink:k.shortLink||k.short_link}):o.default.$native.navigateToMiniProgram({appId:k.otherWeappAppid||k.other_weapp_appid,path:k.otherWeappLink||k.other_weapp_link});else if("calendar_checkin"===l)t.navigate("Checkin",Object(n.a)({},G,M));else if("zodiac"===l)t.navigate("LuckyLottery",Object(n.a)({alias:b},M));else if("shopnote_detail"===l)t.navigate("ShopnoteDetail",Object(n.a)({noteAlias:b},M));else if("mp_article"===l)t.navigate("MpArticle",Object(n.a)({noteAlias:b},M));else if("hotellist"===l||"recharge_center"===l||"point_coupon"===l||"room_typelist"===l||"combolist"===l)t.navigate("CommonWebview",Object(n.a)({src:_},M));else if("period_list"===l)t.navigate("PeriodBuyList",Object(n.a)({},G,M));else if("point_store"===l)t.navigate("PointGoodsList",Object(n.a)({},G,M));else if("groupon"===l||"collector_card"===l||"gift_card"===l)_&&o.default.navigate({url:_});else if("weapp_marketing_page"===l||"marketing_page"===l)t.navigate("MarketingPage",Object(n.a)({},G,M,{id:k.id||""}));else if("survey"===l||"guaguale"===l||"history"===l)x("");else if("video_number"===l){var H=o.default.$native.getStorageSync("channelsLiveInfo")||"";if(!H)return;var{feedId:z,nonceId:Y}=JSON.parse(H);o.default.$native.openChannelsLive&&o.default.$native.openChannelsLive({feedId:z,nonceId:Y,finderUserName:j})}else if("social_fans"===l){var{qrcode:B}=e,X=g()(u.a.add("/v3/message/live-qrcode/member",{kdtId:P,activitiesId:B}),"h5",P);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(X)})}else if("weapp_web_link"===l)x(u.a.add(_));else{if("red-package"===l)return o.default.$native.showRedPackage({url:_}),{};if("member_code"===l)o.default.$native.navigateTo({url:"/packages/member-code/index"});else if("vipcenter"===l)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/free/index"});else if("pay_vipcenter"===l)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/plus/index"});else if("shop_ranking_list"===l){var{tabType:Z}=e;if(Z){var J=g()(u.a.add("/wscshop/showcase/shop-ranking-list",{type:Z}),"h5",P);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(J)})}}else if("video_number_dynamic"===l){var{}=e,V=Object(i.a)(e.videoDynamicParams,C);(e=>{var a=v(e);Object(m.a)().log({et:"click",ei:"wxvideo_video_click",en:"视频号动态点击",params:a})})(e),o.default.$native.openChannelsActivity&&o.default.$native.openChannelsActivity(Object(n.a)({},V,{success:()=>{(e=>{var a=v(e);Object(m.a)().log({et:"custom",ei:"wxvideo_video_jump_success",en:"视频号动态跳转成功",params:a})})(e)},fail:a=>{((e,a)=>{var t=v(e);Object(m.a)().log({et:"custom",ei:"wxvideo_video_jump_fail",en:"视频号动态跳转失败",params:Object(n.a)({},t,{error_msg:null==a?void 0:a.errMsg})})})(e,a)}}))}else if("storelist"===l||"nearby_store_way"===l)o.default.$native.navigateTo({url:"/packages/shop/physical-store/index"});else if("goods_classify"===l)t.navigate("CommonWebview",Object(n.a)({src:_},M));else if(Object.values(h.c).includes(l)){var{context:Q}=a;w(e,Q)}else["booking_mall","express_mall"].includes(l)&&Object(s.default)({method:"GET",path:"wscdeco/decorate-api/getMallFeatureByType.json",data:{type:l}}).then(e=>{var{alias:a}=e;a?t.navigate("Feature",{alias:a}):Object(r.a)("未启用相关微页面")})}}},"K0L/":function(e,a){},LniI:function(e,a){},ML4D:function(e,a){},P1Ym:function(e,a){},RmQ0:function(e,a){},cqgp:function(e,a,t){var i=function(){return(i=Object.assign||function(e){for(var a,t=1,i=arguments.length;t<i;t++)for(var n in a=arguments[t])Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n]);return e}).apply(this,arguments)};a.a=function(e){var a=e.profitRange,t=void 0===a?[]:a,n=e.commissionSendType,o=void 0===n?0:n,s=e.customPointsName,r=void 0===s?"积分":s,l=e.commissionConfigDTO,c=t[0],d=t[1],u=function(e){var a=e.sendType,t=e.pointsName,i=e.config,n=e.maxCommission,o=e.minCommission,s=!!a;if(s&&i){var r=i.everyMoneyFen,l=void 0===r?0:r,c=i.points,d=void 0===c?0:c;n=parseInt(String(Math.floor(n/l)*d),10),o=parseInt(String(Math.floor(o/l)*d),10)}else n/=100,o/=100;return{maxCommissionStr:s?""+n+t:"¥"+n,minCommissionStr:s?""+o+t:"¥"+o,maxCommissionAmount:n,minCommissionAmount:o}}({sendType:o,pointsName:r,config:l,maxCommission:d=d||c,minCommission:c}),p=u.maxCommissionStr,g=u.minCommissionStr,m=u.maxCommissionAmount,v=m!==u.minCommissionAmount,f={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+g+" - "+p,commissionRange:t,maxCommission:m,unit:r,maxCommissionStr:m>0?p:"",isMultiCommission:v};return i(i({},f),{compatibleCommissionText:v?f.commissionRangeText:f.commissionText,compatibleCommission:v?g+" - "+p:p})}},cxMM:function(e,a){},gKWa:function(e,a){},gc3r:function(e,a,t){t.d(a,"b",function(){return u}),t.d(a,"a",function(){return p});var i=t("Fcif"),n=t("jA1y"),o=t("vgcL"),s=t("2wjL"),r=t("u8kV"),l=t("rDSc"),c=t("8B9M"),d=function(e,a){e||!1!==a.isNeedShareMore&&this.setYZData({salesman:a})},u=e=>{var a=Object(l.a)(Object(i.a)({},e,{path:e.url}),"url");return Object(n.c)(a)},p=function(e){var{scene:a,sst:t,gst:n,getSalesmanData:l=d,query:p}=e,g=Object(c.a)()||{},m=g.getToken()||{},{route:v="",options:f={}}=Object(r.d)(),h=p||f,b=s.a.add(v,h),O={gst:n=n||Object(o.e)(a),sst:t,sourceUrl:b},{yzUserId:j}=m;Object(o.f)({url:b,logParams:g.logger.getLogParams&&g.logger.getLogParams(),userId:j,request:u}),Object(o.a)(Object(i.a)({},O)),Object(o.b)({},l.bind(this))}},jHjV:function(e,a,t){function i(e,a,t){for(var i=a.split("."),n=e,o=0;o<i.length-1;o++){var s=i[o];Object.prototype.hasOwnProperty.call(n,s)&&"object"==typeof n[s]||(n[s]={}),n=n[s]}n[i[i.length-1]]=t}t.d(a,"a",function(){return i})},n0bX:function(e,a){},vXaX:function(e,a){},ygrD:function(e,a,t){t.d(a,"a",function(){return o});var i=t("K0L/"),n=t.n(i);class o{constructor(e){this.ctx=e.ctx,this.initCloudData()}initCloudData(){}}o.widgets={Main:n()}}}));
},{isPage:true,isComponent:true,currentFile:'packages/goods-list/all/index.js'});require("packages/goods-list/all/index.js");$gwx3_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_13 || [];
function gz$gwx3_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_13=true;
var x=['./packages/goods-list/common/components/theme-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_13_1()
var eJE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oLE=_n('slot')
_(eJE,oLE)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,2,e,s,gg)){bKE.wxVkey=1
}
bKE.wxXCkey=1
_(r,eJE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/common/components/theme-view/index.wxml'] = [$gwx3_XC_13, './packages/goods-list/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/goods-list/common/components/theme-view/index.wxml'] = $gwx3_XC_13( './packages/goods-list/common/components/theme-view/index.wxml' );
	;__wxRoute = "packages/goods-list/common/components/theme-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/common/components/theme-view/index.js";define("packages/goods-list/common/components/theme-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/common/components/theme-view/index.js'});require("packages/goods-list/common/components/theme-view/index.js");$gwx3_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_14 || [];
function gz$gwx3_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[0])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_14=true;
var x=['./packages/goods-list/components/external-sku/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_14_1()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
var fOE=_mz(z,'a',['bind:close',1,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(oNE,fOE)
}
oNE.wxXCkey=1
oNE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/external-sku/index.wxml'] = [$gwx3_XC_14, './packages/goods-list/components/external-sku/index.wxml'];else __wxAppCode__['packages/goods-list/components/external-sku/index.wxml'] = $gwx3_XC_14( './packages/goods-list/components/external-sku/index.wxml' );
	;__wxRoute = "packages/goods-list/components/external-sku/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/external-sku/index.js";define("packages/goods-list/components/external-sku/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("hlZk",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hlZk:function(t,e,a){a.r(e);var s=a("rqVN"),h=a("tqDJ"),r=getApp();Object(s.b)({name:"external-sku",properties:{show:{type:Boolean,observer(t){t&&this.data.alias&&this.fetchSkuData()}},alias:String},data:{themeClass:r.themeClass},lifetimes:{attached(){this.on("component:sku:cart",this.handleAddCart)},detached(){this.off("component:sku:cart",this.handleAddCart)}},methods:{fetchSkuData(){var{alias:t}=this.data;Object(h.a)(t).then(t=>{this.setYZData({skuData:t})}).catch(t=>{var{msg:e=""}=t;wx.showToast({title:e||"请求数据失败",icon:"none"})})},handleAddCart(t){"add"==t.type&&wx.showToast({title:"添加购物车成功",icon:"none"})},handleSkuClose(){this.setYZData({"skuData.showGoodsSku":!1}),this.triggerEvent("close")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/external-sku/index.js'});require("packages/goods-list/components/external-sku/index.js");$gwx3_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_15 || [];
function gz$gwx3_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'addbd theme-class'])
Z([3,'filter'])
Z([[7],[3,'filters']])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'filters']],[3,'length']],[1,0]])
Z([3,'handleClick'])
Z([a,[3,'c0a228 '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'filter']],[3,'type']],[1,'sort']],[1,'c0a228--sort'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentFilter']]],[1,'c0f74f'],[1,'']]])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'filter']],[3,'type']],[1,'sort']])
Z([[7],[3,'isShowLayoutChange']])
Z([3,'handleChangeLayoutType'])
Z([3,'b64a1'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'currentLayoutType']],[1,'two']],[1,'list-switching'],[1,'list-switch']])
Z([3,'18px'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_15=true;
var x=['./packages/goods-list/components/filter-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_15_1()
var hQE=_n('view')
_rz(z,hQE,'class',0,e,s,gg)
var cSE=_v()
_(hQE,cSE)
var oTE=function(aVE,lUE,tWE,gg){
var bYE=_v()
_(tWE,bYE)
if(_oz(z,4,aVE,lUE,gg)){bYE.wxVkey=1
var oZE=_mz(z,'view',['bindtap',5,'class',1,'data-index',2],[],aVE,lUE,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,8,aVE,lUE,gg)){x1E.wxVkey=1
}
x1E.wxXCkey=1
_(bYE,oZE)
}
bYE.wxXCkey=1
return tWE
}
cSE.wxXCkey=2
_2z(z,2,oTE,e,s,gg,cSE,'filter','index','{{ index }}')
var oRE=_v()
_(hQE,oRE)
if(_oz(z,9,e,s,gg)){oRE.wxVkey=1
var o2E=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var f3E=_mz(z,'a',['name',12,'size',1],[],e,s,gg)
_(o2E,f3E)
_(oRE,o2E)
}
oRE.wxXCkey=1
oRE.wxXCkey=3
_(r,hQE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/filter-bar/index.wxml'] = [$gwx3_XC_15, './packages/goods-list/components/filter-bar/index.wxml'];else __wxAppCode__['packages/goods-list/components/filter-bar/index.wxml'] = $gwx3_XC_15( './packages/goods-list/components/filter-bar/index.wxml' );
	;__wxRoute = "packages/goods-list/components/filter-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/filter-bar/index.js";define("packages/goods-list/components/filter-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("RAJs",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RAJs:function(e,t,r){r.r(t);var i=r("Fcif"),s=r("rqVN");Object(s.b)({externalClasses:["theme-class","theme-color","theme-border-color"],properties:{filters:{type:Object,value:[]},defaultFilter:{type:String,value:0},color:{type:String,value:"#ff4e4d"},currentLayoutType:{type:String,value:"two"},isShowLayoutChange:{type:Boolean,value:!1}},data:{commonFilters:[],currentFilter:0},attached(){this.setYZData({commonFilters:this.data.filters.map(e=>Object(i.a)({},e)),currentFilter:parseInt(this.data.defaultFilter,10)})},methods:{handleClick(e){var{currentTarget:{dataset:{index:t}}}=e;t=parseInt(t,10);var{filters:r,currentFilter:s}=this.data,a=r.slice(),l=Object(i.a)({},r[t]);s===t&&"sort"!==l.type||("sort"===l.type&&(s!==t?this.resetSortDirection(l,t):"descend"===l.sortDirection?(l.sortDirection="ascend",a.splice(t,1,l),this.setYZData({filters:a})):(l.sortDirection="descend",a.splice(t,1,l),this.setYZData({filters:a}))),this.setYZData({currentFilter:t}),this.triggerEvent("change",{filter:l,index:t}))},handleChangeLayoutType(){this.triggerEvent("handleChangeLayoutType")},resetSortDirection(e,t){var r=this.data.filters.slice();e.sortDirection=e.defaultDirection||"ascend",r.splice(t,1,e),this.setYZData({filters:r})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/filter-bar/index.js'});require("packages/goods-list/components/filter-bar/index.js");$gwx3_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_16 || [];
function gz$gwx3_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'c4d393'])
Z([[2,'>'],[[6],[[7],[3,'normalTags']],[3,'length']],[1,0]])
Z([[7],[3,'normalTags']])
Z([[6],[[7],[3,'colors']],[3,'tagBgColor']])
Z([3,'c76dca'])
Z([[7],[3,'index']])
Z([1,true])
Z([[6],[[7],[3,'colors']],[3,'tagTextColor']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_16=true;
var x=['./packages/goods-list/components/recommend/components/ump-tags/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_16_1()
var h5E=_v()
_(r,h5E)
if(_oz(z,0,e,s,gg)){h5E.wxVkey=1
var o6E=_n('view')
_rz(z,o6E,'class',1,e,s,gg)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,2,e,s,gg)){c7E.wxVkey=1
var o8E=_v()
_(c7E,o8E)
var l9E=function(tAF,a0E,eBF,gg){
var oDF=_mz(z,'a',['color',4,'customClass',1,'key',2,'round',3,'textColor',4],[],tAF,a0E,gg)
_(eBF,oDF)
return eBF
}
o8E.wxXCkey=4
_2z(z,3,l9E,e,s,gg,o8E,'item','index','')
}
else{c7E.wxVkey=2
}
c7E.wxXCkey=1
c7E.wxXCkey=3
_(h5E,o6E)
}
h5E.wxXCkey=1
h5E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/recommend/components/ump-tags/index.wxml'] = [$gwx3_XC_16, './packages/goods-list/components/recommend/components/ump-tags/index.wxml'];else __wxAppCode__['packages/goods-list/components/recommend/components/ump-tags/index.wxml'] = $gwx3_XC_16( './packages/goods-list/components/recommend/components/ump-tags/index.wxml' );
	;__wxRoute = "packages/goods-list/components/recommend/components/ump-tags/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/recommend/components/ump-tags/index.js";define("packages/goods-list/components/recommend/components/ump-tags/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("dEtN",{dEtN:function(t,e,o){o.r(e);Component({data:{colors:{tagTextColor:"#ee0a24",tagBgColor:"#ffe2e6"}},properties:{show:{type:Boolean,value:!1},goodsInfo:Object,maxCount:{type:Number,value:1}},observers:{goodsInfo(t){void 0===t&&(t={});var{showDefaultTags:e=[],showTags:o=[]}=t;this.setData({normalTags:o.filter(t=>t).slice(0,this.data.maxCount),defaultTags:e.filter(t=>t).slice(0,this.data.maxCount)})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/recommend/components/ump-tags/index.js'});require("packages/goods-list/components/recommend/components/ump-tags/index.js");$gwx3_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_17 || [];
function gz$gwx3_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTitle']])
Z([[7],[3,'curTitleConfig']])
Z([3,'title'])
Z([3,'handleLoadMore'])
Z([[2,'!'],[[7],[3,'hasMore']]])
Z([[7],[3,'isLoading']])
Z([3,'handleGoodsBuy'])
Z([3,'handleGoodsItemClick'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyBtnExpress']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyButtonType']])
Z([3,'recommend-list'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkType']])
Z([3,'goods-item-corner-mark'])
Z([3,'d'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'goodsMargin']])
Z([[7],[3,'heightStyle']])
Z([3,'cap-recommend'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageRatio']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'layout']])
Z([[7],[3,'recommendList']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'pageMargin']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showBuyButton']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showCornerMark']])
Z([[7],[3,'showLastSelfDefineItem']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSoldNum']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSubTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showUmpTags']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'sizeType']])
Z([1,2])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textAlignType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textStyleType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'umpTagsMaxCount']])
Z([3,'last-item-in-list'])
Z(z[39])
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[41])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_17=true;
var x=['./packages/goods-list/components/recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_17_1()
var oFF=_v()
_(r,oFF)
if(_oz(z,0,e,s,gg)){oFF.wxVkey=1
var cHF=_n('a')
_rz(z,cHF,'componentData',1,e,s,gg)
_(oFF,cHF)
}
var hIF=_n('slot')
_rz(z,hIF,'name',2,e,s,gg)
_(r,hIF)
var oJF=_mz(z,'e',['bind:load',3,'finished',1,'loading',2],[],e,s,gg)
var cKF=_mz(z,'b',['bind:buy',6,'bind:item-click',1,'borderRadiusType',2,'buttonText',3,'buyBtnExpress',4,'buyButtonType',5,'class',6,'cornerMarkImage',7,'cornerMarkType',8,'goodsMargin',11,'heightStyle',12,'id',13,'imageFillStyle',14,'imageRatio',15,'layout',16,'list',17,'pageMargin',18,'showBuyButton',19,'showCornerMark',20,'showLastSelfDefineItem',21,'showOriginPrice',22,'showPrice',23,'showSoldNum',24,'showSubTitle',25,'showTitle',26,'showUmpTags',27,'sizeType',28,'skeletonNumber',29,'textAlignType',30,'textStyleType',31,'umpTagsMaxCount',32],['wx-goods-item-corner-mark',9,'wx-goods-item-ump-tags',10],e,s,gg)
var oLF=_n('view')
_rz(z,oLF,'slot',39,e,s,gg)
var lMF=_n('slot')
_rz(z,lMF,'name',40,e,s,gg)
_(oLF,lMF)
_(cKF,oLF)
_(oJF,cKF)
_(r,oJF)
var fGF=_v()
_(r,fGF)
if(_oz(z,41,e,s,gg)){fGF.wxVkey=1
var aNF=_mz(z,'c',['bind:close',42,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(fGF,aNF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
fGF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/recommend/index.wxml'] = [$gwx3_XC_17, './packages/goods-list/components/recommend/index.wxml'];else __wxAppCode__['packages/goods-list/components/recommend/index.wxml'] = $gwx3_XC_17( './packages/goods-list/components/recommend/index.wxml' );
	;__wxRoute = "packages/goods-list/components/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/recommend/index.js";define("packages/goods-list/components/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aY+m",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"aY+m":function(e,t,a){a.r(t);var i=a("Fcif"),o=a("taYb"),s=a("2wjL"),r=a("8B9M"),n=a("tqDJ"),d=a("GFa9"),l=a("OPDa"),h=a("XCh3"),m=a("jA1y"),c={coupon:(e,t)=>(t.item_id=e.activityId,t),note:(e,t)=>(t.item_id=e.noteId,t)},u={layout:1,size_type:0,border_radius_type:2,image_ratio:1,image_fill_style:1,text_style_type:1,text_align_type:"left",page_margin:16,goods_margin:8,show_title:!0,show_sub_title:!1,show_price:!0,show_origin_price:!1,show_buy_button:!1,show_corner_mark:!1,corner_mark_type:0},g=a("Xq7Z"),p={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"},y=a("1Uvd"),v=Object(r.a)();Component({behaviors:[],options:{multipleSlots:!0},properties:{bizName:String,goodsNumber:Number,layoutConfig:{type:Object,value:{},observer(e){e&&this.setData({curLayoutConfig:o.a.toCamelCase(e)})}},titleConfig:{type:Object,value:{}},pageRandomNumber:{type:String,value:Object(y.a)(8)},componentIndex:{type:Number,value:0},customRecommendName:{type:String,value:""},hasCustomClickHandler:{type:Boolean,value:!1},handleGoodsItemClick:{type:Function},handleGoodsBuy:{type:Function},showLastSelfDefineItem:{type:Boolean,value:!1},page:{type:Number,value:1},loadMore:{type:Boolean,value:!1},handleLoadMore:{type:Function}},data:{heightStyle:"",isLoading:!1,recommendList:[],curLayoutConfig:{},curTitleConfig:{},showTitle:!1,recommendName:"个性化推荐",themeClass:v.themeClass},attached(){this.initTitle(),this.initList()},ready(){var{sizeType:e,layout:t}=this.data.curLayoutConfig;if(+t===g.f.SMALL&&+e!==g.j.WATERFALL)return this.createSelectorQuery().select(".recommend-list >>> .c-goods-recommend >>> .goods-item").boundingClientRect(e=>{e&&e.height>0?this.setData({heightStyle:"overflow: hidden;height: "+Math.ceil(Number(e.height))+"px;"}):this.setData({heightStyle:"height: auto;"})}).exec();this.setData({heightStyle:"height: auto;"})},methods:{initTitle(){var e=o.a.toCamelCase(this.data.titleConfig||{}),{customRecommendName:t}=this.data,{recommendName:a}=this.data,i={title:e.title,show_method:e.showMethod,sub_title:e.subTitle,backgroundColor:e.backgroundColor};t?a=t:e.title&&e.showTitleComponent&&(a=e.title),this.setData({recommendName:a,curTitleConfig:i,showTitle:e.showTitleComponent||!1})},initList(){var e=Object(i.a)({},u,o.a.toSnakeCase(this.data.layoutConfig));this.setData({curLayoutConfig:o.a.toCamelCase(e)}),this.fetchList(1)},computedExtraRecs(){var{layout:e}=this.data.curLayoutConfig;return 1==+e?"note,coupon":""},fetchList(e){var t,{bizName:a,goodsNumber:r,recommendName:n,loadMore:d}=this.data;(t={page:e,pageSize:r,isMini:!0,bizName:a,buyerId:v.getBuyerId()||0,storeId:v.getOfflineId()||0,extraRecs:this.computedExtraRecs()},Object(m.c)({path:"/wscdeco/goods-api/recommend/list.json",data:t})).then(t=>{var{list:a=[],has_more:r=!1}=t,l=[],m=o.a.toCamelCase(a),u=m.some(e=>e.showRankingInfo),{heightStyle:g}=this.data;if(u&&-1!==g.indexOf("overflow")){var y=g.replace(/[^0-9]/gi,"");g="overflow: hidden;height:"+(+y+20)+"px"}m.map((e,t)=>{var a=this.getBannerId(t+1);e.type=e.itemType,"goods"!==e.type&&(e.isExtra=!0);var{rankNo:o,rankType:r}=e.extendedData||{},d="";o&&r&&(d="本店"+p[r]+"第"+o),e.showExtra=!!d,e.extra=[];var h={};d&&(e.extra.push({text:d,color:"var(--icon, #323233)"}),h={rank_type:r,rank_no:o});var m=Object(i.a)({item_id:e.id,item_type:e.type||"goods",banner_id:a,g_kdt_id:e.kdtId,alg:e.algs,recommend_name:n},h);return c[e.type]&&(m=c[e.type](e,m)),e.loggerParams=m,e.bannerId=a,e.h5Url=s.a.add(e.url,Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),e.url=s.a.add("/pages/goods/detail/index",Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),l.push(m),e});var v=this.data.recommendList.concat(m);this.setData({recommendList:v,isLoading:!1,hasMore:r&&d,page:e,heightStyle:g}),Object(h.a)(Object(h.b)("view",l)),this.triggerEvent("afterload",{recommendList:v})}).catch(()=>{this.setData({isLoading:!1})})},handleLoadMore(){this.data.isLoading||this.fetchList(this.data.page+1)},getBannerId(e){var{componentIndex:t,pageRandomNumber:a}=this.data;return l.a.getPageSpmTypeId()+"~recService."+(t+1)+"~"+e+"~"+a},handleGoodsItemClick(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsItemClick",e.detail);var{loggerParams:t=null,url:a="",alias:i,extendedData:o}=e.detail,r=a;if(!/^http[s]?:\/\//.test(a)&&t||(r="/pages/goods/detail/index?alias="+i),o&&o.isKdtUnion){var n=s.a.add(o.cpsPath,{s:o.shortUrl.split("/").pop()});wx.navigateToMiniProgram({appId:o.appid,path:n})}else d.a.navigate({url:r})},handleGoodsBuy(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsBuy",e.detail);var t=e.currentTarget.dataset.alias||e.detail.alias;Object(n.a)(t).then(e=>{this.setData({skuData:e})}).catch(e=>{})},handleSkuClose(){this.setData({"skuData.showGoodsSku":!1})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/recommend/index.js'});require("packages/goods-list/components/recommend/index.js");$gwx3_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_18 || [];
function gz$gwx3_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showFloating']])
Z([[7],[3,'showGuide']])
Z([1,99999])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_18=true;
var x=['./packages/goods-list/components/share-floating/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_18_1()
var ePF=_n('view')
var bQF=_v()
_(ePF,bQF)
if(_oz(z,0,e,s,gg)){bQF.wxVkey=1
}
var oRF=_mz(z,'a',['show',1,'zIndex',1],[],e,s,gg)
_(ePF,oRF)
bQF.wxXCkey=1
_(r,ePF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/share-floating/index.wxml'] = [$gwx3_XC_18, './packages/goods-list/components/share-floating/index.wxml'];else __wxAppCode__['packages/goods-list/components/share-floating/index.wxml'] = $gwx3_XC_18( './packages/goods-list/components/share-floating/index.wxml' );
	;__wxRoute = "packages/goods-list/components/share-floating/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/share-floating/index.js";define("packages/goods-list/components/share-floating/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("g5rP",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{g5rP:function(e,t,a){a.r(t);var o=a("Fcif"),s=a("rqVN"),r=a("BoIy"),i=a("KDJo"),h=a("YeA1"),n=getApp();Object(s.b)({properties:{show:{type:Boolean,value:!1},listQuery:{type:Object},totalAlias:{type:Array,value:[]},iconUrl:{type:String,value:"https://b.yzcdn.cn/goods_share/share-floating.png"}},data:{guideImgUrl:"https://b.yzcdn.cn/goods_share/share_guide.gif",showGuide:!1,showFloating:!1},observers:{show(e){if(e){this.iconController=new r.a().setIcon(this,{priority:80,height:50,cb:[e=>{this.setYZData({bottom:e+"px"})},e=>{this.setYZData({goaway:e})}]});var t=!n.storage.get("share_floating_guide");n.request({path:"/wscshop/shop/shop-meta-info.json",data:{kdt_id:n.getKdtId()}}).then(e=>{var a=Object(i.e)(e),o=a&&t;a&&n.logger.log({et:"view",ei:"view_share_floating",en:"悬浮icon曝光",params:{share_from:5}}),this.setYZData({showFloating:a}),o&&setTimeout(()=>{n.storage.set("share_floating_guide",!0),this.setYZData({showGuide:o})},200)})}}},attached(){},methods:{toVideoList(){n.logger.log({et:"view",ei:"click_share_floating",en:"悬浮icon点击",params:{share_from:5}});var e=this.data.listQuery||{},t=decodeURIComponent(e.keyword||"");e.order_by||delete e.order_by,Object(h.a)().dmc.navigate("Share",{alias:this.data.totalAlias[0],shareFrom:5,listQuery:encodeURIComponent(JSON.stringify(Object(o.a)({},e,{keyword:t})))})},onCloseGuide(){this.setYZData({showGuide:!1})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/share-floating/index.js'});require("packages/goods-list/components/share-floating/index.js");$gwx3_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_19 || [];
function gz$gwx3_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'a1a05'])
Z([a,[3,'padding-top: '],[[7],[3,'navPaddingTop']]])
Z(z[1][2])
Z([3,'toHome'])
Z([3,'c261ef'])
Z([3,'https://b.yzcdn.cn/goods_share/home_black.png'])
Z([3,'25'])
Z([[7],[3,'hasLoadAll']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_19=true;
var x=['./packages/goods-list/components/share-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_19_1()
var oTF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fUF=_v()
_(oTF,fUF)
if(_oz(z,2,e,s,gg)){fUF.wxVkey=1
var hWF=_mz(z,'a',['bind:tap',3,'class',1,'name',2,'size',3],[],e,s,gg)
_(fUF,hWF)
}
var cVF=_v()
_(oTF,cVF)
if(_oz(z,7,e,s,gg)){cVF.wxVkey=1
}
fUF.wxXCkey=1
fUF.wxXCkey=3
cVF.wxXCkey=1
_(r,oTF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/share-tab/index.wxml'] = [$gwx3_XC_19, './packages/goods-list/components/share-tab/index.wxml'];else __wxAppCode__['packages/goods-list/components/share-tab/index.wxml'] = $gwx3_XC_19( './packages/goods-list/components/share-tab/index.wxml' );
	;__wxRoute = "packages/goods-list/components/share-tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/share-tab/index.js";define("packages/goods-list/components/share-tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Ncc1",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Ncc1:function(o,t,i){i.r(t);var e=i("rqVN"),a=i("YeA1"),s=i("KDJo"),n=i("QFAZ"),r=getApp();Object(e.b)({properties:{shareFrom:{type:Number},show:{type:Boolean},groupTitle:{type:String},canShowNavBar:{type:Boolean},listQuery:{type:Object},totalAlias:{type:Array,value:[]}},data:{navBarHeight:"",navPaddingTop:"",navBarTitle:"",showTab:!1,hasLoadAll:!1},observers:{show(o){o&&this.setShowTab()},canShowNavBar(o){o&&!this.data.show&&this.setYZData({hasLoadAll:!0})},groupTitle(o){this.setYZData({navBarTitle:o})}},attached(){var{navBarHeight:o,statusBarHeight:t}=Object(n.b)(),{shareFrom:i,groupTitle:e}=this.data;this.setYZData({navBarHeight:o+"px",navPaddingTop:t+"px",navBarTitle:4===i?"全部商品":e})},methods:{toHome(){Object(a.a)().dmc.switchTab("Home",{kdt_id:r.getKdtId()})},setShowTab(){var o=r.getKdtId(),{shareFrom:t}=this.data;r.request({path:"/wscshop/shop/shop-meta-info.json",data:{kdt_id:o}}).then(o=>{var i=Object(s.e)(o);i&&r.logger.log({et:"view",ei:"view_recommend_tab",en:"推荐tab曝光",params:{share_from:t}}),this.setYZData({showTab:i,hasLoadAll:!0})})},onGotoVideoList(){var{shareFrom:o,totalAlias:t,listQuery:i}=this.data;r.logger.log({et:"click",ei:"click_recommend_tab",en:"推荐tab点击",params:{share_from:o}}),Object(a.a)().dmc.navigate("Share",{shareFrom:o,alias:t[0],listQuery:encodeURIComponent(JSON.stringify(i))})}}})},cqgp:function(o,t,i){var e=function(){return(e=Object.assign||function(o){for(var t,i=1,e=arguments.length;i<e;i++)for(var a in t=arguments[i])Object.prototype.hasOwnProperty.call(t,a)&&(o[a]=t[a]);return o}).apply(this,arguments)};t.a=function(o){var t=o.profitRange,i=void 0===t?[]:t,a=o.commissionSendType,s=void 0===a?0:a,n=o.customPointsName,r=void 0===n?"积分":n,m=o.commissionConfigDTO,c=i[0],h=i[1],l=function(o){var t=o.sendType,i=o.pointsName,e=o.config,a=o.maxCommission,s=o.minCommission,n=!!t;if(n&&e){var r=e.everyMoneyFen,m=void 0===r?0:r,c=e.points,h=void 0===c?0:c;a=parseInt(String(Math.floor(a/m)*h),10),s=parseInt(String(Math.floor(s/m)*h),10)}else a/=100,s/=100;return{maxCommissionStr:n?""+a+i:"¥"+a,minCommissionStr:n?""+s+i:"¥"+s,maxCommissionAmount:a,minCommissionAmount:s}}({sendType:s,pointsName:r,config:m,maxCommission:h=h||c,minCommission:c}),p=l.maxCommissionStr,d=l.minCommissionStr,u=l.maxCommissionAmount,g=u!==l.minCommissionAmount,v={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+d+" - "+p,commissionRange:i,maxCommission:u,unit:r,maxCommissionStr:u>0?p:"",isMultiCommission:g};return e(e({},v),{compatibleCommissionText:g?v.commissionRangeText:v.commissionText,compatibleCommission:g?d+" - "+p:p})}}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/share-tab/index.js'});require("packages/goods-list/components/share-tab/index.js");$gwx3_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_20 || [];
function gz$gwx3_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dc510'])
Z([3,'prefix'])
Z([[7],[3,'btnText']])
Z([[7],[3,'hasIcon']])
Z([3,'a9c06'])
Z([[7],[3,'icon']])
Z([3,'suffix'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_20=true;
var x=['./packages/goods-list/components/ump/coupon/actions/button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_20_1()
var cYF=_n('view')
_rz(z,cYF,'class',0,e,s,gg)
var l1F=_n('slot')
_rz(z,l1F,'name',1,e,s,gg)
_(cYF,l1F)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,2,e,s,gg)){oZF.wxVkey=1
var a2F=_v()
_(oZF,a2F)
if(_oz(z,3,e,s,gg)){a2F.wxVkey=1
var t3F=_mz(z,'a',['customClass',4,'name',1],[],e,s,gg)
_(a2F,t3F)
}
a2F.wxXCkey=1
a2F.wxXCkey=3
}
var e4F=_n('slot')
_rz(z,e4F,'name',6,e,s,gg)
_(cYF,e4F)
oZF.wxXCkey=1
oZF.wxXCkey=3
_(r,cYF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/actions/button/index.wxml'] = [$gwx3_XC_20, './packages/goods-list/components/ump/coupon/actions/button/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/actions/button/index.wxml'] = $gwx3_XC_20( './packages/goods-list/components/ump/coupon/actions/button/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/actions/button/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/actions/button/index.js";define("packages/goods-list/components/ump/coupon/actions/button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("vvO2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,t){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},vvO2:function(e,o,t){t.r(o);var r=t("u8kV"),l=Behavior({properties:{btnType:{type:String,value:"normal",observer(){this.init&&this.init()}},btnText:{type:String,value:""},icon:{type:String,optionalTypes:[Boolean],value:"arrow"}}}),b=t("6SZ0"),a=t("z0hh"),i=[l,b.a,a.a];Object(r.c)({behaviors:i,options:{multipleSlots:!0},data:{btnBoxCls:"",hasIcon:!0},methods:{handleClickBtn(e){var{disabled:o,unavailable:t}=this.data;o||t||this.triggerEvent("click-btn",e)},disabledObserver(){this.init()},init(){var{btnType:e,disabled:o,unavailable:t,icon:r}=this.data,l={"coupon-button__box":!0,"coupon-button__flat":"flat"===e,"coupon-button__disabled":o,"coupon-button__unavailable":t};this.setYZData({hasIcon:!1!==r,btnBoxCls:Object.keys(l).filter(e=>l[e]).join(" ")})}}})},z0hh:function(e,o,t){var r={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=r[e]||{},{mainColor:t,borderColor:l,bgColor:b}=o,a="",i="",n="",s="";t&&l&&b&&(a="color: "+t+";",i="background-color: "+t+";",n="border: 1px solid "+l+";",s="background-color: "+b+";"),this.setYZData({themeConfig:o,themeMainStyle:a,themeBorderStyle:n,themeBgStyle:s,themeMainBgStyle:i}),this.themeClassChange&&this.themeClassChange(o)}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/actions/button/index.js'});require("packages/goods-list/components/ump/coupon/actions/button/index.js");$gwx3_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_21 || [];
function gz$gwx3_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([[2,'||'],[[6],[[7],[3,'themeConfig']],[3,'mainColor']],[1,'#fa1919']])
Z([[7],[3,'disabled']])
Z([3,'18px'])
Z([3,'b4409'])
Z([[7],[3,'unavailable']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_21=true;
var x=['./packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_21_1()
var o6F=_mz(z,'a',['bind:change',0,'checkedColor',1,'disabled',1,'iconSize',2,'labelClass',3,'unavailable',4,'value',5],[],e,s,gg)
var x7F=_n('slot')
_(o6F,x7F)
_(r,o6F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml'] = [$gwx3_XC_21, './packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml'] = $gwx3_XC_21( './packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/actions/checkbox/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/actions/checkbox/index.js";define("packages/goods-list/components/ump/coupon/actions/checkbox/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("wcJ/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},"wcJ/":function(e,o,r){r.r(o);var l=r("u8kV"),t=Behavior({properties:{value:{type:Boolean,value:!1}}}),b=r("6SZ0"),a=r("z0hh"),s=[t,b.a,a.a];Object(l.c)({behaviors:s,externalClasses:["custom-class"],options:{multipleSlots:!0},data:{themeConfig:{}},methods:{handleChange(e){this.triggerEvent("change",e)}}})},z0hh:function(e,o,r){var l={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=l[e]||{},{mainColor:r,borderColor:t,bgColor:b}=o,a="",s="",c="",i="";r&&t&&b&&(a="color: "+r+";",s="background-color: "+r+";",c="border: 1px solid "+t+";",i="background-color: "+b+";"),this.setYZData({themeConfig:o,themeMainStyle:a,themeBorderStyle:c,themeBgStyle:i,themeMainBgStyle:s}),this.themeClassChange&&this.themeClassChange(o)}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/actions/checkbox/index.js'});require("packages/goods-list/components/ump/coupon/actions/checkbox/index.js");$gwx3_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_22 || [];
function gz$gwx3_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_22=true;
var x=['./packages/goods-list/components/ump/coupon/actions/stamp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_22_1()
var f9F=_v()
_(r,f9F)
if(_oz(z,0,e,s,gg)){f9F.wxVkey=1
}
f9F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/actions/stamp/index.wxml'] = [$gwx3_XC_22, './packages/goods-list/components/ump/coupon/actions/stamp/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/actions/stamp/index.wxml'] = $gwx3_XC_22( './packages/goods-list/components/ump/coupon/actions/stamp/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/actions/stamp/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/actions/stamp/index.js";define("packages/goods-list/components/ump/coupon/actions/stamp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("3Hlo",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3Hlo":function(e,t,o){o.r(t);var r=o("u8kV"),l=[Behavior({properties:{visible:{type:Boolean,value:!1,observer(){this.init&&this.init()}},position:{type:String,value:"bottomRight",observer(){this.init&&this.init()}},url:{type:String,observer(e){this.setDefaultUrl&&this.setDefaultUrl(e)}},width:{type:String,value:"44px"},height:{type:String,value:"44px"}}}),o("z0hh").a];Object(r.c)({behaviors:l,data:{defaultUrl:"https://img01.yzcdn.cn/public_files/8f1af7ae720f0aa1634d4fd6f93f7cd6.png",cls:"",style:""},methods:{init(){var{position:e,width:t,height:o}=this.data,r=["coupon-stamp","coupon-stamp__pos-"+e];this.setYZData({cls:r.join(" "),style:"width: "+t+"; height: "+o})},themeClassChange(){var{url:e}=this.data;this.setDefaultUrl(e)},setDefaultUrl(e){var{defaultUrl:t,themeConfig:o}=this.data;this.setYZData({defaultUrl:e||o.stamp||t})}}})},z0hh:function(e,t,o){var r={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};t.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var t=r[e]||{},{mainColor:o,borderColor:l,bgColor:i}=t,a="",s="",b="",c="";o&&l&&i&&(a="color: "+o+";",s="background-color: "+o+";",b="border: 1px solid "+l+";",c="background-color: "+i+";"),this.setYZData({themeConfig:t,themeMainStyle:a,themeBorderStyle:b,themeBgStyle:c,themeMainBgStyle:s}),this.themeClassChange&&this.themeClassChange(t)}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/actions/stamp/index.js'});require("packages/goods-list/components/ump/coupon/actions/stamp/index.js");$gwx3_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_23 || [];
function gz$gwx3_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'statusData']],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_23=true;
var x=['./packages/goods-list/components/ump/coupon/actions/status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_23_1()
var hAG=_v()
_(r,hAG)
if(_oz(z,0,e,s,gg)){hAG.wxVkey=1
}
hAG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/actions/status/index.wxml'] = [$gwx3_XC_23, './packages/goods-list/components/ump/coupon/actions/status/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/actions/status/index.wxml'] = $gwx3_XC_23( './packages/goods-list/components/ump/coupon/actions/status/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/actions/status/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/actions/status/index.js";define("packages/goods-list/components/ump/coupon/actions/status/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("qx8O",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{qx8O:function(t,e,s){s.r(e);var r=s("u8kV"),o=[Behavior({properties:{status:{type:Number},color:{type:String},statusText:{type:String}}})],a={1:{text:"有效的",color:"#969799"},2:{text:"已使用",color:"#969799"},3:{text:"已过期",color:"#969799"},4:{text:"无效的",color:"#969799"},5:{text:"已锁定",color:"#969799"},6:{text:"已转赠",color:"#969799"}};Object(r.c)({behaviors:o,externalClasses:["custom-class"],options:{multipleSlots:!0},ready(){this.computedData()},data:{style:"",statusData:{}},methods:{computedData(){var{color:t,status:e,statusText:s}=this.data,r=a[e]||{};1===e&&(r={}),s&&(r={text:s});var o=t||r.color;this.setYZData({statusData:r,style:"color: "+o+";"})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/actions/status/index.js'});require("packages/goods-list/components/ump/coupon/actions/status/index.js");$gwx3_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_24 || [];
function gz$gwx3_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_24=true;
var x=['./packages/goods-list/components/ump/coupon/content/content-body/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_24_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/content/content-body/index.wxml'] = [$gwx3_XC_24, './packages/goods-list/components/ump/coupon/content/content-body/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/content/content-body/index.wxml'] = $gwx3_XC_24( './packages/goods-list/components/ump/coupon/content/content-body/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/content/content-body/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/content/content-body/index.js";define("packages/goods-list/components/ump/coupon/content/content-body/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("oBkl",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,a,s){a.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Lv7G:function(e,a,s){a.a=Behavior({properties:{content:{type:String,value:"extra"},extra:{type:String,value:""}}})},oBkl:function(e,a,s){s.r(a);var r=s("u8kV"),i=s("Lv7G"),t=s("6SZ0"),l=[i.a,t.a];Object(r.c)({behaviors:l,data:{disabledClass:"",unavailableClass:""},methods:{disabledObserver(){var{disabled:e,unavailable:a}=this.data;this.setYZData({disabledClass:e?"coupon-contentbody__disabled":"",unavailableClass:a?"coupon-contentbody__unavailable":""})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/content/content-body/index.js'});require("packages/goods-list/components/ump/coupon/content/content-body/index.js");$gwx3_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_25 || [];
function gz$gwx3_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c8ecdc '],[[7],[3,'disabledClass']],[3,' '],[[7],[3,'unavailableClass']]])
Z([3,'e7f33 c63dd2'])
Z([3,'C1'])
Z([3,'ff688'])
Z([[7],[3,'content']])
Z([[7],[3,'disabled']])
Z([[7],[3,'extra']])
Z([[7],[3,'unavailable']])
Z([3,'e7f33 d359e'])
Z([3,'C2'])
Z(z[3])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'unavailable']]],[1,''],[1,'e537f']])
Z([[7],[3,'description']])
Z(z[5])
Z(z[7])
Z([[7],[3,'validEndTime']])
Z([[7],[3,'validStartTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_25=true;
var x=['./packages/goods-list/components/ump/coupon/content/content-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_25_1()
var oDG=_n('view')
_rz(z,oDG,'class',0,e,s,gg)
var lEG=_n('view')
_rz(z,lEG,'class',1,e,s,gg)
var aFG=_n('slot')
_rz(z,aFG,'name',2,e,s,gg)
_(lEG,aFG)
var tGG=_mz(z,'a',['class',3,'content',1,'disabled',2,'extra',3,'unavailable',4],[],e,s,gg)
_(lEG,tGG)
_(oDG,lEG)
var eHG=_n('view')
_rz(z,eHG,'class',8,e,s,gg)
var bIG=_n('slot')
_rz(z,bIG,'name',9,e,s,gg)
_(eHG,bIG)
var oJG=_mz(z,'b',['class',10,'customClass',1,'description',2,'disabled',3,'unavailable',4,'validEndTime',5,'validStartTime',6],[],e,s,gg)
_(eHG,oJG)
_(oDG,eHG)
_(r,oDG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/content/content-box/index.wxml'] = [$gwx3_XC_25, './packages/goods-list/components/ump/coupon/content/content-box/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/content/content-box/index.wxml'] = $gwx3_XC_25( './packages/goods-list/components/ump/coupon/content/content-box/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/content/content-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/content/content-box/index.js";define("packages/goods-list/components/ump/coupon/content/content-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("nDx+",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,a,t){a.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Lv7G:function(e,a,t){a.a=Behavior({properties:{content:{type:String,value:"extra"},extra:{type:String,value:""}}})},S0En:function(e,a,t){a.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},"nDx+":function(e,a,t){t.r(a);var i=t("u8kV"),s=t("Lv7G"),r=t("S0En"),l=t("6SZ0"),o=[s.a,r.a,l.a];Object(i.c)({behaviors:o,options:{multipleSlots:!0},properties:{},data:{disabledClass:"",unavailableClass:""},methods:{disabledObserver(){var{disabled:e,unavailable:a}=this.data;this.setYZData({disabledClass:e?"coupon-contentbox__disabled":"",unavailableClass:a?"coupon-contentbox__unavailable":""})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/content/content-box/index.js'});require("packages/goods-list/components/ump/coupon/content/content-box/index.js");$gwx3_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_26 || [];
function gz$gwx3_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'e081c custom-class'])
Z([[7],[3,'boxCls']])
Z([a,[[7],[3,'themeBgStyle']],[3,' '],[[7],[3,'themeBorderStyle']]])
Z([3,'c442cd'])
Z([3,'A'])
Z([3,'C'])
Z([3,'B'])
Z([3,'D'])
Z([[7],[3,'showCollapse']])
Z([[2,'>='],[[7],[3,'collapse']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_26=true;
var x=['./packages/goods-list/components/ump/coupon/coupon-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_26_1()
var oLG=_n('view')
_rz(z,oLG,'class',0,e,s,gg)
var cNG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hOG=_n('view')
_rz(z,hOG,'class',3,e,s,gg)
var oPG=_n('slot')
_rz(z,oPG,'name',4,e,s,gg)
_(hOG,oPG)
var cQG=_n('slot')
_rz(z,cQG,'name',5,e,s,gg)
_(hOG,cQG)
var oRG=_n('slot')
_rz(z,oRG,'name',6,e,s,gg)
_(hOG,oRG)
_(cNG,hOG)
var lSG=_n('slot')
_rz(z,lSG,'name',7,e,s,gg)
_(cNG,lSG)
_(oLG,cNG)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,8,e,s,gg)){fMG.wxVkey=1
var aTG=_v()
_(fMG,aTG)
if(_oz(z,9,e,s,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
}
fMG.wxXCkey=1
_(r,oLG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/coupon-box/index.wxml'] = [$gwx3_XC_26, './packages/goods-list/components/ump/coupon/coupon-box/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/coupon-box/index.wxml'] = $gwx3_XC_26( './packages/goods-list/components/ump/coupon/coupon-box/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/coupon-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/coupon-box/index.js";define("packages/goods-list/components/ump/coupon/coupon-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Dmh1",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(o,e,l){e.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Dmh1:function(o,e,l){l.r(e);var s=l("u8kV"),r=l("6SZ0"),a=l("z0hh"),t=[r.a,a.a];Object(s.c)({behaviors:t,externalClasses:["custom-class","custom-action-class"],options:{multipleSlots:!0},properties:{displayType:{type:String,value:"card",observer:"computedClass"},noBoxshadow:{type:Boolean,observer:"computedClass"},collapse:{type:Number,default:0,observer(){this.computedClass(),this.computedCollapseCls()}}},data:{boxCls:"",collapseCls:"",showCollapse:!1},methods:{disabledObserver(){this.computedClass()},computedClass(){var{displayType:o,noBoxshadow:e,collapse:l,disabled:s,unavailable:r}=this.data,a="flat"===o,t={"coupon-box__box":!0,"coupon-box__flat":a,"coupon-box__card":!a,"coupon-box__disabled":s,"coupon-box__unavailable":r,"coupon-box__no-boxshadow":e,"coupon-box__show-collapse":l>1};this.setYZData({boxCls:Object.keys(t).filter(o=>t[o]).join(" ")})},computedCollapseCls(){var{collapse:o}=this.data,e=o>1,l={"coupon-box__collapse":!0,["coupon-box__collapse-"+Math.min(o||0,3)]:e};this.setYZData({showCollapse:e,collapseCls:Object.keys(l).filter(o=>l[o]).join(" ")})}}})},z0hh:function(o,e,l){var s={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};e.a=Behavior({properties:{themeClass:{type:String,value:"",observer(o){var e=s[o]||{},{mainColor:l,borderColor:r,bgColor:a}=e,t="",b="",c="",p="";l&&r&&a&&(t="color: "+l+";",b="background-color: "+l+";",c="border: 1px solid "+r+";",p="background-color: "+a+";"),this.setYZData({themeConfig:e,themeMainStyle:t,themeBorderStyle:c,themeBgStyle:p,themeMainBgStyle:b}),this.themeClassChange&&this.themeClassChange(e)}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/coupon-box/index.js'});require("packages/goods-list/components/ump/coupon/coupon-box/index.js");$gwx3_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_27 || [];
function gz$gwx3_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c08e58 custom-class '],[[7],[3,'unavailableClass']],[3,' '],[[7],[3,'disabledClass']]])
Z([[7],[3,'valueStyle']])
Z([[2,'&&'],[[7],[3,'computedDescription']],[[6],[[7],[3,'computedDescription']],[3,'length']]])
Z([3,'c8c3a0'])
Z([[2,'==='],[[6],[[7],[3,'computedDescription']],[3,'length']],[1,1]])
Z([1,true])
Z([[7],[3,'computedDescription']])
Z([3,'*this'])
Z([[2,'!=='],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[7],[3,'computedDescription']],[3,'length']]])
Z([[7],[3,'validEndTime']])
Z([[7],[3,'showTimeData']])
Z([[6],[[7],[3,'timeDate']],[3,'days']])
Z([3,'handleCountDownChange'])
Z([3,'c08e58__countdown'])
Z([[7],[3,'format']])
Z([[7],[3,'time']])
Z(z[5])
Z([[7],[3,'description']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_27=true;
var x=['./packages/goods-list/components/ump/coupon/description/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_27_1()
var bWG=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,2,e,s,gg)){oXG.wxVkey=1
var xYG=_n('view')
_rz(z,xYG,'class',3,e,s,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,4,e,s,gg)){oZG.wxVkey=1
}
else{oZG.wxVkey=2
var f1G=_v()
_(oZG,f1G)
var c2G=function(o4G,h3G,c5G,gg){
var l7G=_v()
_(c5G,l7G)
if(_oz(z,8,o4G,h3G,gg)){l7G.wxVkey=1
}
l7G.wxXCkey=1
return c5G
}
f1G.wxXCkey=2
_2z(z,6,c2G,e,s,gg,f1G,'item','index','*this')
}
oZG.wxXCkey=1
_(oXG,xYG)
}
else if(_oz(z,9,e,s,gg)){oXG.wxVkey=2
var a8G=_v()
_(oXG,a8G)
if(_oz(z,10,e,s,gg)){a8G.wxVkey=1
var t9G=_v()
_(a8G,t9G)
if(_oz(z,11,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
}
a8G.wxXCkey=1
}
var e0G=_mz(z,'a',['bind:change',12,'class',1,'format',2,'time',3,'useSlot',4],[],e,s,gg)
_(bWG,e0G)
oXG.wxXCkey=1
_(r,bWG)
var eVG=_v()
_(r,eVG)
if(_oz(z,17,e,s,gg)){eVG.wxVkey=1
}
eVG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/description/index.wxml'] = [$gwx3_XC_27, './packages/goods-list/components/ump/coupon/description/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/description/index.wxml'] = $gwx3_XC_27( './packages/goods-list/components/ump/coupon/description/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/description/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/description/index.js";define("packages/goods-list/components/ump/coupon/description/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("cAuh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,t,i){t.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},S0En:function(e,t,i){t.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},cAuh:function(e,t,i){i.r(t);var a=i("Fcif"),s=i("eijD"),r=i("u8kV"),n=i("S0En"),o=i("6SZ0"),d=i("03az"),l=[n.a,o.a];Object(r.c)({behaviors:l,externalClasses:["custom-class"],options:{multipleSlots:!0},data:{computedDescription:[],time:0,timeDate:{},showTimeData:!1,valueStyle:"",disabledClass:"",unavailableClass:""},ready(){this.initData(),setTimeout(()=>{this.computedFontSize().then(e=>{this.setYZData({valueStyle:"font-size: "+e+";"})})})},methods:{computedFontSize(){var e=this;return Object(s.a)(function*(){var{isAuthFontSize:t,description:i}=e.data;if(!t||!i)return"12px";var a=(yield e.getBoundingClientRectWidth(".coupon-description"))/(yield e.getBoundingClientRectWidth(".coupon-description-copy"));if(a>1)return"12px";var s=Math.trunc(12*a);return Math.max(s,10)+"px"})()},getBoundingClientRectWidth(e){return new Promise(t=>{wx.createSelectorQuery().in(this).select(e).boundingClientRect(function(e){void 0===e&&(e={}),t(e.width||0)}).exec()})},disabledObserver(){var{disabled:e,unavailable:t}=this.data;this.setYZData({disabledClass:e?"coupon-description__disabled":"",unavailableClass:t?"coupon-description__unavailable":""})},handleCountDownChange(e){var{detail:t={}}=e;this.setYZData({showTimeData:!0,timeDate:Object(a.a)({},t)},{immediate:!0})},initData(){this.setYZData({time:this.computedTime(),computedDescription:this.formatDescription()})},formatDescription(){var{description:e,validStartTime:t,validEndTime:i}=this.data;if(e)return e.split("-");if(t&&i&&i-t>1728e5)return[Object(d.b)(Object(d.d)(t),"yyyy.MM.dd")+" "," "+Object(d.b)(Object(d.d)(i),"yyyy.MM.dd")];return""},computedTime(){var{validEndTime:e}=this.data,t=0;if(e){var i=e-+new Date;t=Math.max(0,i)}return t}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/description/index.js'});require("packages/goods-list/components/ump/coupon/description/index.js");$gwx3_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_28 || [];
function gz$gwx3_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_28=true;
var x=['./packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml'] = [$gwx3_XC_28, './packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml'] = $gwx3_XC_28( './packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/discount-info/discount-body/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/discount-info/discount-body/index.js";define("packages/goods-list/components/ump/coupon/discount-info/discount-body/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("w/VS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,t,o){t.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},rHha:function(e,t,o){t.a=Behavior({properties:{value:{type:Number,optionalTypes:[String]},prefix:{type:String,value:""},unit:{type:String,value:"元"},autoWidth:{type:Boolean,value:!0},maxWidth:{type:Number,value:112},autoFormatValue:{type:Boolean,value:!1}}})},"w/VS":function(e,t,o){o.r(t);var r=o("eijD"),a=o("u8kV"),i=o("rHha"),l=o("6SZ0"),n=o("z0hh"),s=[i.a,l.a,n.a];Object(a.c)({behaviors:s,options:{multipleSlots:!0},data:{valueStyle:"",disabledClass:"",unavailableClass:"",money:{}},ready(){this.setYZData({money:this.computedMoney()},{immediate:!0}),setTimeout(()=>{this.computedFontSize().then(e=>{this.setYZData({valueStyle:"font-size: "+e+";"})})})},methods:{computedMoney(){var{autoFormatValue:e,value:t,unit:o}=this.data;return e?function(e){return void 0===e&&(e=0),e/100>=1e4?{value:(e=Math.floor(e/100))/1e4,unit:"万元"}:{value:e/100,unit:"元"}}(t):{value:t,unit:o}},disabledObserver(){var{disabled:e,unavailable:t}=this.data;this.setYZData({disabledClass:e?"coupon-discountbody__disabled":"",unavailableClass:t?"coupon-discountbody__unavailable":""})},computedFontSize(){var e=this;return Object(r.a)(function*(){var{maxWidth:t}=e.data;t-=24;var o=yield e.getBoundingClientRectWidth(".coupon-discountbody"),r=(yield e.getBoundingClientRectWidth(".coupon-discountbody__prefix"))+(yield e.getBoundingClientRectWidth(".coupon-discountbody__unit")),a=(t-r)/(o-r);if(a>1)return"29px";var i=Math.trunc(29*a);return Math.max(i,12)+"px"})()},getBoundingClientRectWidth(e){return new Promise(t=>{wx.createSelectorQuery().in(this).select(e).boundingClientRect(function(e){void 0===e&&(e={}),t(e.width||0)}).exec()})}}})},z0hh:function(e,t,o){var r={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};t.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var t=r[e]||{},{mainColor:o,borderColor:a,bgColor:i}=t,l="",n="",s="",d="";o&&a&&i&&(l="color: "+o+";",n="background-color: "+o+";",s="border: 1px solid "+a+";",d="background-color: "+i+";"),this.setYZData({themeConfig:t,themeMainStyle:l,themeBorderStyle:s,themeBgStyle:d,themeMainBgStyle:n}),this.themeClassChange&&this.themeClassChange(t)}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/discount-info/discount-body/index.js'});require("packages/goods-list/components/ump/coupon/discount-info/discount-body/index.js");$gwx3_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_29 || [];
function gz$gwx3_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c37ff7'])
Z([3,'c560c7'])
Z([3,'A1'])
Z([[7],[3,'autoFormatValue']])
Z([[7],[3,'autoWidth']])
Z([3,'f5e5d'])
Z([[7],[3,'disabled']])
Z([[7],[3,'maxWidth']])
Z([[7],[3,'prefix']])
Z([[7],[3,'themeClass']])
Z([[7],[3,'unavailable']])
Z([[7],[3,'unit']])
Z([[7],[3,'value']])
Z(z[1])
Z([3,'A2'])
Z(z[5])
Z([[7],[3,'description']])
Z(z[6])
Z([1,true])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_29=true;
var x=['./packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_29_1()
var xCH=_n('view')
_rz(z,xCH,'class',0,e,s,gg)
var oDH=_n('view')
_rz(z,oDH,'class',1,e,s,gg)
var fEH=_n('slot')
_rz(z,fEH,'name',2,e,s,gg)
_(oDH,fEH)
var cFH=_mz(z,'a',['autoFormatValue',3,'autoWidth',1,'class',2,'disabled',3,'maxWidth',4,'prefix',5,'themeClass',6,'unavailable',7,'unit',8,'value',9],[],e,s,gg)
_(oDH,cFH)
_(xCH,oDH)
var hGH=_n('view')
_rz(z,hGH,'class',13,e,s,gg)
var oHH=_n('slot')
_rz(z,oHH,'name',14,e,s,gg)
_(hGH,oHH)
var cIH=_mz(z,'b',['class',15,'description',1,'disabled',2,'isAuthFontSize',3,'unavailable',4],[],e,s,gg)
_(hGH,cIH)
_(xCH,hGH)
_(r,xCH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml'] = [$gwx3_XC_29, './packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml'] = $gwx3_XC_29( './packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/discount-info/discount-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/discount-info/discount-box/index.js";define("packages/goods-list/components/ump/coupon/discount-info/discount-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("AQUn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},AQUn:function(e,o,r){r.r(o);var t=r("u8kV"),l=r("rHha"),a=r("S0En"),i=r("6SZ0"),b=r("z0hh"),n=[l.a,a.a,i.a,b.a];Object(t.c)({behaviors:n,options:{multipleSlots:!0},properties:{},data:{},methods:{}})},S0En:function(e,o,r){o.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},rHha:function(e,o,r){o.a=Behavior({properties:{value:{type:Number,optionalTypes:[String]},prefix:{type:String,value:""},unit:{type:String,value:"元"},autoWidth:{type:Boolean,value:!0},maxWidth:{type:Number,value:112},autoFormatValue:{type:Boolean,value:!1}}})},z0hh:function(e,o,r){var t={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=t[e]||{},{mainColor:r,borderColor:l,bgColor:a}=o,i="",b="",n="",s="";r&&l&&a&&(i="color: "+r+";",b="background-color: "+r+";",n="border: 1px solid "+l+";",s="background-color: "+a+";"),this.setYZData({themeConfig:o,themeMainStyle:i,themeBorderStyle:n,themeBgStyle:s,themeMainBgStyle:b}),this.themeClassChange&&this.themeClassChange(o)}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/discount-info/discount-box/index.js'});require("packages/goods-list/components/ump/coupon/discount-info/discount-box/index.js");$gwx3_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_30 || [];
function gz$gwx3_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'collapse']])
Z([3,'custom-coupon-box-action-class'])
Z([3,'custom-coupon-box-class'])
Z([[7],[3,'disabled']])
Z([[7],[3,'displayType']])
Z([[7],[3,'themeClass']])
Z([[7],[3,'unavailable']])
Z([3,'A'])
Z([[7],[3,'autoFormatValue']])
Z([[6],[[7],[3,'coupon']],[3,'threshold']])
Z(z[3])
Z([[7],[3,'discountPrefix']])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'coupon']],[3,'unit']])
Z([[6],[[7],[3,'coupon']],[3,'value']])
Z([3,'36px'])
Z([3,'topLeft'])
Z(z[5])
Z([[7],[3,'topLeftIcon']])
Z([[2,'!'],[[2,'!'],[[7],[3,'topLeftIcon']]]])
Z(z[16])
Z([[6],[[7],[3,'coupon']],[3,'name']])
Z([[6],[[7],[3,'coupon']],[3,'validTime']])
Z(z[3])
Z([[7],[3,'couponNameSuffix']])
Z([3,'C'])
Z([3,'max-width: 100%;'])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'coupon']],[3,'validEndTime']])
Z([[6],[[7],[3,'coupon']],[3,'validStartTime']])
Z([[2,'!'],[[7],[3,'hideBtnWrap']]])
Z([3,'B'])
Z([3,'width: 100%;'])
Z([[7],[3,'isCheckbox']])
Z([3,'handleCheckboxChange'])
Z(z[3])
Z(z[5])
Z(z[6])
Z([[7],[3,'checkboxValue']])
Z([3,'checkbox'])
Z([[6],[[7],[3,'coupon']],[3,'status']])
Z(z[42])
Z([1,true])
Z([3,'handleBtnClick'])
Z([[7],[3,'btnText']])
Z([[7],[3,'btnType']])
Z(z[3])
Z([[7],[3,'btnIcon']])
Z(z[5])
Z(z[6])
Z([3,'btnPrefix'])
Z([3,'prefix'])
Z([3,'btnSuffix'])
Z([3,'suffix'])
Z(z[5])
Z([[7],[3,'getBRUrl']])
Z([[7],[3,'showCheckIn']])
Z([3,'couponExtra'])
Z([3,'D'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_30=true;
var x=['./packages/goods-list/components/ump/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_30_1()
var lKH=_mz(z,'a',['collapse',0,'customActionClass',1,'customClass',1,'disabled',2,'displayType',3,'themeClass',4,'unavailable',5],[],e,s,gg)
var tMH=_n('view')
_rz(z,tMH,'slot',7,e,s,gg)
var eNH=_mz(z,'b',['autoFormatValue',8,'description',1,'disabled',2,'prefix',3,'themeClass',4,'unavailable',5,'unit',6,'value',7],[],e,s,gg)
_(tMH,eNH)
var bOH=_mz(z,'c',['height',16,'position',1,'themeClass',2,'url',3,'visible',4,'width',5],[],e,s,gg)
_(tMH,bOH)
_(lKH,tMH)
var oPH=_mz(z,'d',['content',22,'description',1,'disabled',2,'extra',3,'slot',4,'style',5,'themeClass',6,'unavailable',7,'validEndTime',8,'validStartTime',9],[],e,s,gg)
_(lKH,oPH)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,32,e,s,gg)){aLH.wxVkey=1
var xQH=_mz(z,'view',['slot',33,'style',1],[],e,s,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,35,e,s,gg)){oRH.wxVkey=1
var fSH=_mz(z,'f',['bind:change',36,'disabled',1,'themeClass',2,'unavailable',3,'value',4],[],e,s,gg)
var cTH=_n('slot')
_rz(z,cTH,'name',41,e,s,gg)
_(fSH,cTH)
_(oRH,fSH)
}
else if(_oz(z,42,e,s,gg)){oRH.wxVkey=2
var hUH=_n('g')
_rz(z,hUH,'status',43,e,s,gg)
_(oRH,hUH)
}
else{oRH.wxVkey=3
var oVH=_mz(z,'e',['bind:click-btn',45,'btnText',1,'btnType',2,'disabled',3,'icon',4,'themeClass',5,'unavailable',6],[],e,s,gg)
var cWH=_mz(z,'slot',['name',52,'slot',1],[],e,s,gg)
_(oVH,cWH)
var oXH=_mz(z,'slot',['name',54,'slot',1],[],e,s,gg)
_(oVH,oXH)
_(oRH,oVH)
}
var lYH=_mz(z,'c',['themeClass',56,'url',1,'visible',2],[],e,s,gg)
_(xQH,lYH)
oRH.wxXCkey=1
oRH.wxXCkey=3
oRH.wxXCkey=3
oRH.wxXCkey=3
_(aLH,xQH)
}
var aZH=_mz(z,'slot',['name',59,'slot',1],[],e,s,gg)
_(lKH,aZH)
aLH.wxXCkey=1
aLH.wxXCkey=3
_(r,lKH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/index.wxml'] = [$gwx3_XC_30, './packages/goods-list/components/ump/coupon/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/index.wxml'] = $gwx3_XC_30( './packages/goods-list/components/ump/coupon/index.wxml' );
	;__wxRoute = "packages/goods-list/components/ump/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/components/ump/coupon/index.js";define("packages/goods-list/components/ump/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QgfV",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},QgfV:function(e,o,r){r.r(o);var t=r("u8kV"),l=r("6SZ0"),a=r("z0hh"),b=[l.a,a.a];Object(t.c)({behaviors:b,externalClasses:["custom-coupon-box-class","custom-coupon-box-action-class"],properties:{coupon:{type:Object,value:{}},autoFormatValue:Boolean,displayType:String,collapse:Number,topLeftIcon:String,bottomRightIcon:{type:String,optionalTypes:[Boolean],observer(e){this.setYZData({showCheckIn:!!e,getBRUrl:"string"==typeof e?e:void 0})}},hideBtnWrap:Boolean,discountPrefix:String,couponNameSuffix:String,isCheckbox:{type:Boolean,value:!1},checkboxValue:{type:Boolean,value:!1},btnType:String,btnText:String,btnIcon:{type:String,optionalTypes:[Boolean],value:"arrow"}},options:{multipleSlots:!0},data:{showCheckIn:!1,getBRUrl:""},methods:{handleBtnClick(e){this.triggerEvent("click-btn",e)},handleCheckboxChange(e){this.triggerEvent("checkbox-change",e)}}})},z0hh:function(e,o,r){var t={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=t[e]||{},{mainColor:r,borderColor:l,bgColor:a}=o,b="",n="",c="",s="";r&&l&&a&&(b="color: "+r+";",n="background-color: "+r+";",c="border: 1px solid "+l+";",s="background-color: "+a+";"),this.setYZData({themeConfig:o,themeMainStyle:b,themeBorderStyle:c,themeBgStyle:s,themeMainBgStyle:n}),this.themeClassChange&&this.themeClassChange(o)}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/components/ump/coupon/index.js'});require("packages/goods-list/components/ump/coupon/index.js");$gwx3_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_31 || [];
function gz$gwx3_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'_opt']],[3,'layoutOpt']],[[6],[[6],[[7],[3,'_opt']],[3,'layoutOpt']],[3,'type']]])
Z([[7],[3,'_opt']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z(z[3])
Z([[9],[[9],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]],[[8],'buttonClick',[[8],'en',[1,'showcaseHandleGoodsBuy']]]],[[8],'onItemImageLoaded',[[8],'en',[1,'handleItemImageLoaded']]]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'uuid']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_31=true;
var x=['./packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_31_1()
var e2H=_v()
_(r,e2H)
if(_oz(z,0,e,s,gg)){e2H.wxVkey=1
var b3H=_mz(z,'a',['_opt',1,'bind:_init',1,'bind:button-click',2,'bind:item-click',3,'bind:on-item-image-loaded',4,'data-t',5,'kdtId',6,'uuid',7],[],e,s,gg)
_(e2H,b3H)
}
e2H.wxXCkey=1
e2H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml'] = [$gwx3_XC_31, './packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml'] = $gwx3_XC_31( './packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml' );
	;__wxRoute = "packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.js";define("packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("WyMi",Object.assign({},require("~/v.js").modules,{WyMi:function(e,t,i){i.r(t);var d={props:{_opt:{type:Object,default:()=>{}},kdtId:{type:Object,default:()=>{}},uuid:{type:String,default:""}},methods:{handleItemClick(e){this.$emit("item-click",e)},showcaseHandleGoodsBuy(e){this.$emit("button-click",e)},handleItemImageLoaded(e){this.$emit("on-item-image-loaded",e)}},ud:!0},a=i("9ZMt");t.default=a.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.js'});require("packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.js");$gwx3_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_32 || [];
function gz$gwx3_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ump-tags-container'])
Z([[2,'>'],[[6],[[7],[3,'normalTags']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'normalTags']])
Z(z[2])
Z([3,'_tic'])
Z([3,'ump-tag'])
Z([[6],[[7],[3,'colors']],[3,'tagBgColor']])
Z([1,true])
Z([[6],[[7],[3,'colors']],[3,'tagTextColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_32=true;
var x=['./packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_32_1()
var x5H=_n('view')
_rz(z,x5H,'class',0,e,s,gg)
var o6H=_v()
_(x5H,o6H)
if(_oz(z,1,e,s,gg)){o6H.wxVkey=1
var f7H=_v()
_(o6H,f7H)
var c8H=function(o0H,h9H,cAI,gg){
var lCI=_mz(z,'a',['bind:_init',6,'class',1,'color',2,'round',3,'textColor',4],[],o0H,h9H,gg)
_(cAI,lCI)
return cAI
}
f7H.wxXCkey=4
_2z(z,4,c8H,e,s,gg,f7H,'item','index','index')
}
else{o6H.wxVkey=2
}
o6H.wxXCkey=1
o6H.wxXCkey=3
_(r,x5H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml'] = [$gwx3_XC_32, './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml'] = $gwx3_XC_32( './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml' );
	;__wxRoute = "packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.js";define("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("ZCLG",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{ZCLG:function(e,a,s){s.r(a);var t=s("4U5+"),r={name:"ump-tags",props:{showTags:{type:Array,default:[]},showDefaultTags:{type:Array,default:[]},maxNum:{type:Number,default:0}},data:()=>({colors:t.a}),computed:{normalTags(){return this.showTags.slice(0,this.maxNum)},defaultTags(){return this.showDefaultTags.slice(0,this.maxNum)}},ud:!0},u=s("9ZMt");a.default=u.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.js'});require("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.js");$gwx3_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_33 || [];
function gz$gwx3_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[8],'en',[1,'loadMore']]])
Z([3,'swipe'])
Z([1,false])
Z(z[4])
Z([[7],[3,'loadingMore']])
Z([[7],[3,'layoutConfig']])
Z(z[0])
Z([3,'item'])
Z([[7],[3,'formatRecommendList']])
Z([3,'alias'])
Z(z[7])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'card']])
Z(z[0])
Z(z[1])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'cap-card-text-info'])
Z([[7],[3,'showCornerMark']])
Z([3,'card-custom-tags'])
Z(z[0])
Z([1,1])
Z([[6],[[7],[3,'item']],[3,'showDefaultTags']])
Z([[6],[[7],[3,'item']],[3,'showTags']])
Z([[2,'&&'],[[7],[3,'showMoreBtn']],[[7],[3,'listLoaded']]])
Z(z[7])
Z(z[0])
Z(z[1])
Z([3,'showcase-item-more'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z(z[0])
Z([3,'showcase-item-more-icon'])
Z([[2,'!'],[[7],[3,'listLoaded']]])
Z(z[7])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_33=true;
var x=['./packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_33_1()
var tEI=_mz(z,'d',['bind:_init',0,'bind:load',1,'data-t',1,'direction',2,'finished',3,'immediateCheck',4,'loading',5],[],e,s,gg)
var eFI=_mz(z,'a',['_opt',7,'bind:_init',1],[],e,s,gg)
var xII=_v()
_(eFI,xII)
var oJI=function(cLI,fKI,hMI,gg){
var cOI=_mz(z,'b',['_opt',12,'bind:_init',1],[],cLI,fKI,gg)
var oPI=_mz(z,'c',['_opt',14,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],cLI,fKI,gg)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,19,cLI,fKI,gg)){lQI.wxVkey=1
}
var aRI=_n('view')
_rz(z,aRI,'slot',20,cLI,fKI,gg)
var tSI=_mz(z,'e',['bind:_init',21,'maxNum',1,'showDefaultTags',2,'showTags',3],[],cLI,fKI,gg)
_(aRI,tSI)
_(oPI,aRI)
lQI.wxXCkey=1
_(cOI,oPI)
_(hMI,cOI)
return hMI
}
xII.wxXCkey=4
_2z(z,10,oJI,e,s,gg,xII,'item','index','alias')
var bGI=_v()
_(eFI,bGI)
if(_oz(z,25,e,s,gg)){bGI.wxVkey=1
var eTI=_mz(z,'b',['_opt',26,'bind:_init',1],[],e,s,gg)
var bUI=_mz(z,'view',['bind:tap',28,'class',1,'data-t',2],[],e,s,gg)
var oVI=_mz(z,'i',['bind:_init',31,'class',1],[],e,s,gg)
_(bUI,oVI)
_(eTI,bUI)
_(bGI,eTI)
}
var oHI=_v()
_(eFI,oHI)
if(_oz(z,33,e,s,gg)){oHI.wxVkey=1
var xWI=_mz(z,'b',['_opt',34,'bind:_init',1],[],e,s,gg)
_(oHI,xWI)
}
bGI.wxXCkey=1
bGI.wxXCkey=3
oHI.wxXCkey=1
oHI.wxXCkey=3
_(tEI,eFI)
_(r,tEI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml'] = [$gwx3_XC_33, './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml'] = $gwx3_XC_33( './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml' );
	;__wxRoute = "packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.js";define("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("UpYf",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{UpYf:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("9ZMt"),r=a("Vg0o"),o=a("OK7I"),m=a.n(o),d=a("NHEX"),n=a.n(d),u=a("Ba3d"),h=a("73P+"),c={name:"goods-recommend",props:{bizName:String,show:{type:Boolean,default:!1},kdtId:{type:Number,default:0},buyerId:{type:Number,default:0},offlineId:{type:Number,default:0},loggerSpm:{type:String,default:".0"},loggerParams:{type:Object,default:{}},goodsNumber:{type:Number,default:6},maxGoodsNumber:{type:Number,default:20},layoutConfig:{type:Object,default:()=>({})},callbackConfig:{type:Object,default:()=>({})},titleConfig:{type:Object,default:()=>({})},pageRandomNumber:{type:String,default:m()(8)},componentIndex:{type:Number,default:0},customRecommendName:{type:String,default:"个性化推荐"},extraParams:{type:Object,default:()=>({})},showCornerMark:{type:Boolean,default:!1}},data(){return{ajaxing:!1,recommendList:[],curTitleConfig:{},showTitle:!1,loadingMore:!1,page:1,hasMore:!0,recommendName:this.customRecommendName,showMoreBtn:!1,listLoaded:!1}},mounted(){this.fetchList()},computed:{finished(){return!this.hasMore||!(this.maxGoodsNumber>0)||this.recommendList.length>=this.maxGoodsNumber},formatRecommendList(){return Object(h.b)(this.recommendList)},uuid(){return n()(this.loggerParams,"user.uuid","")}},methods:{jumpPage(){this.$emit("jump-page",{bizName:this.bizName})},getFetchExtraParams(){var e=Object(s.a)({storeId:this.offlineId,extraRecs:[],isMini:"web"!==i.default.getEnv()},this.extraParams),{storeId:t,extraRecs:a,isMini:r,goodsId:o}=e;return{storeId:t,extraRecs:a,isMini:r,goodsId:o}},fetchList(e){return Object(u.a)({kdtId:this.kdtId,buyerId:this.buyerId,pageNum:e||1,pageSize:this.goodsNumber,bizName:this.bizName,extraParams:this.getFetchExtraParams(),uuid:this.uuid}).then(t=>{var{list:a=[],hasMore:i}=t;this.hasMore=i;var o=Object(h.a)({list:Object(r.mapKeysToCamelCase)(a),curLength:this.recommendList.length,bannerOpt:{loggerSpm:this.loggerSpm,componentIndex:this.componentIndex,pageRandomNumber:this.pageRandomNumber},recommendName:this.recommendName}),m=[...this.recommendList,...o].slice(0,this.maxGoodsNumber).map((e,t)=>Object(s.a)({},e,{index:t}));setTimeout(()=>{this.listLoaded=!0},200),this.showMoreBtn=i&&m.length>=this.goodsNumber,(e||1===this.page)&&this.$emit("render-success",{hasMore:i,recommendList:m}),this.recommendList=m}).catch(()=>{this.$emit("load-failed")})},loadMore(){var e=this.page+1;this.loadingMore=!0,this.fetchList(e).then(()=>{this.loadingMore=!1,this.page=e})},handleItemClick(e){this.$emit("item-click",e)}}};t.default=i.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.js'});require("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.js");$gwx3_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_34 || [];
function gz$gwx3_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showItem']])
Z([3,'c429f1'])
Z([[7],[3,'showcaseStyle']])
Z([3,'_p'])
Z([3,'c34ff8'])
Z([[8],'tap',[[9],[[8],'en',[1,'jumpPage']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'_tic'])
Z([3,'c59255'])
Z([3,'arrow'])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'bizName']])
Z([[7],[3,'buyerId']])
Z([[7],[3,'recommendName']])
Z([[9],[[9],[[9],[[8],'renderSuccess',[[8],'en',[1,'handleLoadedFn']]],[[8],'loadFailed',[[8],'en',[1,'handleLoadedFn']]]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]],[[8],'jumpPage',[[8],'en',[1,'jumpPage']]]])
Z([[7],[3,'goodsNumber']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'loggerParams']])
Z([[7],[3,'loggerSpm']])
Z([[7],[3,'maxGoodsNumber']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'loaded']])
Z([[6],[[7],[3,'item']],[3,'showCornerMark']])
Z(z[6])
Z([3,'20px'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_34=true;
var x=['./packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_34_1()
var fYI=_v()
_(r,fYI)
if(_oz(z,0,e,s,gg)){fYI.wxVkey=1
var cZI=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var h1I=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var o2I=_mz(z,'a',['bind:_init',6,'class',1,'name',2],[],e,s,gg)
_(h1I,o2I)
_(cZI,h1I)
var c3I=_mz(z,'c',['bind:_init',9,'bind:item-click',1,'bind:jump-page',2,'bind:load-failed',3,'bind:render-success',4,'bizName',5,'buyerId',6,'customRecommendName',7,'data-t',8,'goodsNumber',9,'kdtId',10,'layoutConfig',11,'loggerParams',12,'loggerSpm',13,'maxGoodsNumber',14,'offlineId',15,'show',16,'showCornerMark',17],[],e,s,gg)
_(cZI,c3I)
var o4I=_mz(z,'b',['bind:_init',27,'size',1],[],e,s,gg)
_(cZI,o4I)
_(fYI,cZI)
}
fYI.wxXCkey=1
fYI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml'] = [$gwx3_XC_34, './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml'] = $gwx3_XC_34( './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml' );
	;__wxRoute = "packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.js";define("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("BjTb",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{BjTb:function(e,t,i){i.r(t);var d=i("9ZMt"),o=i("UC9k"),a=i("YeA1"),m={props:["item","kdtId","buyerId","offlineId","loggerSpm","loggerParams"],data:()=>({showItem:!0,showMoreBtn:!1,loaded:!1,maxGoodsNumber:10,goodsNumber:10,recommendName:"智能商品悬浮窗",layoutConfig:{type:"swipe",itemMargin:12}}),computed:{showcaseStyle(){return this.item.backgroundImage?"background-image: url("+this.item.backgroundImage+"); background-size: cover;":""}},methods:{handleLoadedFn(e){void 0===e&&(e={}),this.loaded=!0;var{hasMore:t,recommendList:i=[]}=e;0===i.length&&(this.showItem=!1),this.$emit("loaded",{bizName:this.item.bizName,recommendList:i})},handleItemClick(e){this.$emit("item-click",e)},jumpPage(e){var{bizName:t}=e;Object(a.a)().dmc.navigate(o.Biz2Dmc[t],{kdtId:this.kdtId,oid:this.offlineId})}},ud:!0};t.default=d.default.component(m)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.js'});require("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.js");$gwx3_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_35 || [];
function gz$gwx3_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasGoodsShowcase']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'showcase-popup'])
Z([[7],[3,'customStyle']])
Z([[8],'clickOverlay',[[8],'en',[1,'close']]])
Z([3,'bottom'])
Z([1,true])
Z(z[7])
Z([[7],[3,'show']])
Z([[7],[3,'showComp']])
Z(z[1])
Z(z[2])
Z([3,'c9fc9c'])
Z([3,'#c8c9cc'])
Z([[8],'tap',[[8],'en',[1,'close']]])
Z([3,'cross'])
Z([3,'22px'])
Z([3,'c360ca'])
Z([3,'item'])
Z([[7],[3,'showcaseItemList']])
Z([3,'bizName'])
Z(z[1])
Z(z[2])
Z(z[2])
Z([[7],[3,'buyerId']])
Z([[9],[[8],'loaded',[[8],'en',[1,'handleLoaded']]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]])
Z([[7],[3,'item']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'loggerParams']])
Z([[7],[3,'loggerSpm']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'isEmpty']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_35=true;
var x=['./packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_35_1()
var a6I=_v()
_(r,a6I)
if(_oz(z,0,e,s,gg)){a6I.wxVkey=1
var t7I=_mz(z,'a',['bind:_init',1,'bind:click-overlay',1,'class',2,'customStyle',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,10,e,s,gg)){e8I.wxVkey=1
var b9I=_n('view')
var o0I=_mz(z,'b',['bind:_init',11,'bind:tap',1,'class',2,'color',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(b9I,o0I)
var xAJ=_n('view')
_rz(z,xAJ,'class',18,e,s,gg)
var fCJ=_v()
_(xAJ,fCJ)
var cDJ=function(oFJ,hEJ,cGJ,gg){
var lIJ=_mz(z,'c',['bind:_init',22,'bind:item-click',1,'bind:loaded',2,'buyerId',3,'data-t',4,'item',5,'kdtId',6,'loggerParams',7,'loggerSpm',8,'offlineId',9],[],oFJ,hEJ,gg)
_(cGJ,lIJ)
return cGJ
}
fCJ.wxXCkey=4
_2z(z,20,cDJ,e,s,gg,fCJ,'item','index','bizName')
var oBJ=_v()
_(xAJ,oBJ)
if(_oz(z,32,e,s,gg)){oBJ.wxVkey=1
}
oBJ.wxXCkey=1
_(b9I,xAJ)
_(e8I,b9I)
}
e8I.wxXCkey=1
e8I.wxXCkey=3
_(a6I,t7I)
}
a6I.wxXCkey=1
a6I.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml'] = [$gwx3_XC_35, './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml'] = $gwx3_XC_35( './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml' );
	;__wxRoute = "packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.js";define("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/llc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"/llc":function(e,t,s){s.r(t);var a=s("Fcif"),o=s("9ZMt"),i=s("YeA1"),h=s("cZBx"),r=s("UC9k"),c=s("jS8r"),d={name:"GoodsShowcase",data(){return{hasGoodsShowcase:!1,themeVars:"",kdtId:0,buyerId:0,offlineId:0,shopMetaInfo:{},loggerSpm:this.ctx.logger.getPageSpm(),loggerParams:this.ctx.logger.getLogParams(),show:!1,showComp:!1,showcaseListMap:{},showcaseItemList:Object(c.a)({showcaseItemList:r.SHOWCASE_ITEM_LIST,kdtId:this.kdtId,oid:this.offlineId})}},computed:{isEmpty(){return Object.keys(this.showcaseListMap).length===this.showcaseItemList.length&&Object.values(this.showcaseListMap).every(e=>Array.isArray(e)&&0===e.length)},customStyle(){return"background-color: #f7f8fa;"+this.themeVars}},watch:{shopMetaInfo(e){e&&this.fetchGoodsShowcaseIcon()},showcaseListMap(e){if(Object.keys(e).length===this.showcaseItemList.length){var t=Object.keys(e).reduce((t,s)=>[...t,...e[s].map(e=>e.loggerParams)],[]);this.ctx.logger.log({et:"view",ei:"view",en:"商品曝光",params:{view_objs:t}})}}},created(){var e=this;Object(i.b)(this,["themeVars","kdtId","buyerId","offlineId","shopMetaInfo","hasGoodsShowcase"]),this.ctx.event.listen("goods:showcase",function(t){void 0===t&&(t=!0),e.show=t,t&&(e.showComp=!0)})},methods:{close(){this.show=!1},handleLoaded(e){var{bizName:t,recommendList:s}=e;this.showcaseListMap=Object(a.a)({},this.showcaseListMap,{[t]:s||[]})},handleItemClick(e){var{alias:t,loggerParams:s,imageUrl:a,title:o,width:i,height:h,menberPrice:r}=e,{banner_id:c,alg:d}=s;Object.assign(s,{goods_name:o||"",menberPrice:r||0}),this.ctx.logger.log({et:"click",ei:"open_goods",en:"打开商品详情",params:s}),this.ctx.dmc.navigate("GoodsDetail",{alias:t,banner_id:c,alg:d},{bizParams:{pageType:"GoodsDetail",alias:t,image:{url:a,width:i,height:h},title:o}})},fetchGoodsShowcaseIcon(){var e=Object(c.b)("web"===o.default.getEnv()?r.URL_PATTERN_MAP_WEB:r.URL_PATTERN_MAP_MINI,this.ctx.env.route);if(!(r.HAS_GOODS_SHOWCASE_PAGE_TYPES.indexOf(e)>-1))return!1;Object(h.a)({kdtId:this.kdtId,pageType:e}).then(e=>{var{iconData:t}=e||{};t&&(this.ctx.data.openFloatGoods=!0)})}}};t.default=o.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.js'});require("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.js");$gwx3_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_36 || [];
function gz$gwx3_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'km__right-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_36=true;
var x=['./packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_36_1()
var tKJ=_n('slot')
_rz(z,tKJ,'name',0,e,s,gg)
_(r,tKJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml'] = [$gwx3_XC_36, './packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml'] = $gwx3_XC_36( './packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml' );
	;__wxRoute = "packages/goods-list/search-result/exensions/page-setup/components/keys-map/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.js";define("packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("EyD7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{EyD7:function(e,r,t){t.r(r);var s=t("rqVN");Object(s.b)({options:{multipleSlots:!0},properties:{title:String,showKeys:Array},methods:{onKeyTap(e){var{currentTarget:{dataset:{text:r}}}=e;this.triggerEvent("click",{text:r})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.js'});require("packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.js");$gwx3_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_37 || [];
function gz$gwx3_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c5ee3c'])
Z([3,'putawayHandle'])
Z([3,'c32922'])
Z([3,'#969799'])
Z([3,'cross'])
Z([[2,'&&'],[[6],[[7],[3,'couponData']],[3,'name']],[[2,'==='],[[7],[3,'couponStatus']],[1,'unaccalimed']]])
Z([1,false])
Z([[7],[3,'couponData']])
Z([[7],[3,'themeClass']])
Z([3,'btnPrefix'])
Z([3,'receivedHandle'])
Z([3,'get_coupon'])
Z([3,'var(--ump-icon)'])
Z([3,'main-text'])
Z([3,'e6db6'])
Z([[2,'&&'],[[6],[[7],[3,'couponData']],[3,'name']],[[2,'==='],[[7],[3,'couponStatus']],[1,'received']]])
Z([3,'var(--ump-coupon-bg)'])
Z([3,'var(--ump-border)'])
Z([3,'c746fb'])
Z([3,'c1ade1'])
Z([3,'c83b00'])
Z(z[12])
Z([3,'a58e6'])
Z(z[12])
Z([3,'denomination-unit'])
Z([3,'c50b6d'])
Z([[6],[[7],[3,'couponData']],[3,'validTime']])
Z([1,true])
Z([3,'onChange'])
Z([3,'onFinished'])
Z([[2,'-'],[[6],[[7],[3,'couponData']],[3,'validEndTime']],[[7],[3,'curTime']]])
Z(z[27])
Z([[2,'>'],[[6],[[7],[3,'timeData']],[3,'days']],[1,0]])
Z(z[32])
Z([3,'var(--ump-main-bg)'])
Z([3,'useHandle'])
Z([3,'var(--ump-main-text)'])
Z([3,'c20041'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_37=true;
var x=['./packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_37_1()
var bMJ=_n('view')
_rz(z,bMJ,'class',0,e,s,gg)
var oPJ=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fQJ=_mz(z,'c',['color',3,'name',1],[],e,s,gg)
_(oPJ,fQJ)
_(bMJ,oPJ)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,5,e,s,gg)){oNJ.wxVkey=1
var cRJ=_mz(z,'a',['btnIcon',6,'coupon',1,'themeClass',2],[],e,s,gg)
var hSJ=_n('view')
_rz(z,hSJ,'slot',9,e,s,gg)
var oTJ=_mz(z,'d',['bind:next',10,'scene',1],[],e,s,gg)
var cUJ=_mz(z,'e',['bg',12,'color',1,'customClass',2],[],e,s,gg)
_(oTJ,cUJ)
_(hSJ,oTJ)
_(cRJ,hSJ)
_(oNJ,cRJ)
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,15,e,s,gg)){xOJ.wxVkey=1
var oVJ=_mz(z,'e',['bg',16,'border',1,'customClass',2],[],e,s,gg)
var lWJ=_n('view')
_rz(z,lWJ,'class',19,e,s,gg)
var tYJ=_n('view')
_rz(z,tYJ,'class',20,e,s,gg)
var eZJ=_mz(z,'e',['color',21,'customClass',1],[],e,s,gg)
_(tYJ,eZJ)
var b1J=_mz(z,'e',['color',23,'customClass',1],[],e,s,gg)
_(tYJ,b1J)
_(lWJ,tYJ)
var o2J=_n('view')
_rz(z,o2J,'class',25,e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,26,e,s,gg)){x3J.wxVkey=1
}
else{x3J.wxVkey=2
var o4J=_mz(z,'b',['bind:change',28,'bind:finish',1,'time',2,'useSlot',3],[],e,s,gg)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,32,e,s,gg)){f5J.wxVkey=1
}
var c6J=_v()
_(o4J,c6J)
if(_oz(z,33,e,s,gg)){c6J.wxVkey=1
}
f5J.wxXCkey=1
c6J.wxXCkey=1
_(x3J,o4J)
}
x3J.wxXCkey=1
x3J.wxXCkey=3
_(lWJ,o2J)
var h7J=_mz(z,'e',['bg',34,'bindtap',1,'color',2,'customClass',3],[],e,s,gg)
_(lWJ,h7J)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,38,e,s,gg)){aXJ.wxVkey=1
}
aXJ.wxXCkey=1
_(oVJ,lWJ)
_(xOJ,oVJ)
}
oNJ.wxXCkey=1
oNJ.wxXCkey=3
xOJ.wxXCkey=1
xOJ.wxXCkey=3
_(r,bMJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml'] = [$gwx3_XC_37, './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml'] = $gwx3_XC_37( './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml' );
	;__wxRoute = "packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.js";define("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("LuY8",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{LuY8:function(t,e,s){s.r(e);var a=s("rqVN"),r=getApp();Object(a.b)({options:{multipleSlots:!0},properties:{themeClass:String,searchText:String,couponStatus:String,couponData:Object,logParams:Object,countDownNum:Number},data:{timer:null,curTime:new Date().getTime(),themeImage:""},attached(){this.countDown()},detached(){clearInterval(this.data.timer)},methods:{getPopupCloseLog(){return{et:"click",ei:"click_Popup_close",en:"发券弹窗关闭按钮点击",params:this.data.logParams}},putawayHandle(){this.triggerEvent("onstatus"),r.logger&&r.logger.log(this.getPopupCloseLog())},receivedHandle(){this.triggerEvent("received",this.data.countDownNum)},useHandle(){this.triggerEvent("use")},countDown(){var{countDownNum:t}=this.data;this.setYZData({timer:setInterval(()=>{t--,this.setYZData({countDownNum:t}),0===t&&(clearInterval(this.data.timer),this.triggerEvent("onstatus"))},1e3)})},onChange(t){var e=t.detail;e&&(e.hours=e.hours<10?"0"+e.hours:e.hours,e.minutes=e.minutes<10?"0"+e.minutes:e.minutes,e.seconds=e.seconds<10?"0"+e.seconds:e.seconds),this.setYZData({timeData:e})},onFinished(){this.triggerEvent("onstatus")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.js'});require("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.js");$gwx3_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_38 || [];
function gz$gwx3_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'var(--ump-coupon-bg)'])
Z([3,'c5fe26'])
Z([3,'0.06'])
Z([3,'a7378'])
Z([3,'var(--ump-icon)'])
Z([3,'caf9b'])
Z([[2,'==='],[[7],[3,'couponStatus']],[1,'unaccalimed']])
Z([1,true])
Z([3,'onChange'])
Z([3,'onFinished'])
Z([[2,'-'],[[6],[[7],[3,'couponData']],[3,'validEndTime']],[[7],[3,'curTime']]])
Z(z[7])
Z([[2,'>'],[[6],[[7],[3,'timeData']],[3,'days']],[1,0]])
Z(z[12])
Z([3,'c2ee68'])
Z(z[6])
Z([3,'receivedHandle'])
Z([3,'get_coupon'])
Z([3,'var(--ump-main-bg)'])
Z([3,'var(--ump-main-text)'])
Z([3,'b3fd5'])
Z(z[7])
Z(z[18])
Z([3,'useHandle'])
Z(z[19])
Z(z[20])
Z([3,'closeHandle'])
Z([3,'c491cc'])
Z([3,'#969799'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_38=true;
var x=['./packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_38_1()
var c9J=_mz(z,'b',['bg',0,'customClass',1,'opacity',1],[],e,s,gg)
var o0J=_n('view')
_rz(z,o0J,'class',3,e,s,gg)
var lAK=_n('b')
_rz(z,lAK,'color',4,e,s,gg)
_(o0J,lAK)
var aBK=_n('view')
_rz(z,aBK,'class',5,e,s,gg)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,6,e,s,gg)){tCK.wxVkey=1
}
else{tCK.wxVkey=2
var eDK=_mz(z,'a',['bind:change',8,'bind:finish',1,'time',2,'useSlot',3],[],e,s,gg)
var bEK=_v()
_(eDK,bEK)
if(_oz(z,12,e,s,gg)){bEK.wxVkey=1
}
var oFK=_v()
_(eDK,oFK)
if(_oz(z,13,e,s,gg)){oFK.wxVkey=1
}
bEK.wxXCkey=1
oFK.wxXCkey=1
_(tCK,eDK)
}
tCK.wxXCkey=1
tCK.wxXCkey=3
_(o0J,aBK)
_(c9J,o0J)
var xGK=_n('view')
_rz(z,xGK,'class',14,e,s,gg)
var oHK=_v()
_(xGK,oHK)
if(_oz(z,15,e,s,gg)){oHK.wxVkey=1
var fIK=_mz(z,'c',['bind:next',16,'scene',1],[],e,s,gg)
var cJK=_mz(z,'b',['bg',18,'color',1,'customClass',2],[],e,s,gg)
_(fIK,cJK)
_(oHK,fIK)
}
else{oHK.wxVkey=2
var hKK=_mz(z,'b',['bg',22,'bindtap',1,'color',2,'customClass',3],[],e,s,gg)
_(oHK,hKK)
}
var oLK=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var cMK=_mz(z,'d',['color',28,'name',1],[],e,s,gg)
_(oLK,cMK)
_(xGK,oLK)
oHK.wxXCkey=1
oHK.wxXCkey=3
oHK.wxXCkey=3
_(c9J,xGK)
_(r,c9J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml'] = [$gwx3_XC_38, './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml'] = $gwx3_XC_38( './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml' );
	;__wxRoute = "packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.js";define("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("FwHG",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{FwHG:function(e,t,s){s.r(t);var a=s("rqVN"),i=getApp();Object(a.b)({options:{multipleSlots:!0},properties:{title:String,couponStatus:String,couponData:Object,logParams:Object},data:{curTime:new Date().getTime(),timeData:{},remindClass:"putaway-desc"},ready(){this.remindHandle()},methods:{getCloseLog(){return{et:"click",ei:"click_close",en:"发券浮层关闭按钮点击",params:this.data.logParams}},closeHandle(){this.triggerEvent("onstatus"),i.logger&&i.logger.log(this.getCloseLog())},receivedHandle(){this.triggerEvent("received")},useHandle(){this.triggerEvent("use")},onChange(e){var t=e.detail;t&&(t.hours=t.hours<10?"0"+t.hours:t.hours,t.minutes=t.minutes<10?"0"+t.minutes:t.minutes,t.seconds=t.seconds<10?"0"+t.seconds:t.seconds),this.setYZData({timeData:t})},onFinished(){this.triggerEvent("onstatus")},remindHandle(){this.data.couponData.validEndTime-this.data.curTime>36e5?this.setYZData({remindClass:"putaway-desc"}):this.setYZData({remindClass:"putaway-desc-remind"})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.js'});require("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.js");$gwx3_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_39 || [];
function gz$gwx3_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'f885f '],[[2,'?:'],[[2,'&&'],[[7],[3,'iPhoneX']],[[2,'!'],[[7],[3,'isClose']]]],[1,'c3c97'],[1,'']]])
Z([[7],[3,'show']])
Z([a,[3,'c57a5e '],[[2,'?:'],[[7],[3,'isPutaway']],[1,'e4f8d'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isClose']],[1,'c716f6'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isExpansion']],[1,'c1180a'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isPutaway']]],[[2,'!'],[[7],[3,'isClose']]]],[[7],[3,'isGetCoupon']]])
Z([3,'putawayHandle'])
Z([3,'receivedHandle'])
Z([3,'useHandle'])
Z([[7],[3,'countDownNum']])
Z([[7],[3,'couponData']])
Z([[7],[3,'couponStatus']])
Z([[7],[3,'logParams']])
Z([[7],[3,'searchText']])
Z([[7],[3,'themeClass']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isPutaway']],[[2,'!'],[[7],[3,'isClose']]]],[[7],[3,'isGetCoupon']]])
Z([3,'closeHandle'])
Z(z[5])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_39=true;
var x=['./packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_39_1()
var lOK=_n('view')
_rz(z,lOK,'class',0,e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,1,e,s,gg)){aPK.wxVkey=1
var tQK=_n('view')
_rz(z,tQK,'class',2,e,s,gg)
var eRK=_v()
_(tQK,eRK)
if(_oz(z,3,e,s,gg)){eRK.wxVkey=1
var oTK=_mz(z,'a',['bindonstatus',4,'bindreceived',1,'binduse',2,'countDownNum',3,'couponData',4,'couponStatus',5,'logParams',6,'searchText',7,'themeClass',8],[],e,s,gg)
_(eRK,oTK)
}
var bSK=_v()
_(tQK,bSK)
if(_oz(z,13,e,s,gg)){bSK.wxVkey=1
var xUK=_mz(z,'b',['bindonstatus',14,'bindreceived',1,'binduse',2,'couponData',3,'couponStatus',4,'logParams',5],[],e,s,gg)
_(bSK,xUK)
}
eRK.wxXCkey=1
eRK.wxXCkey=3
bSK.wxXCkey=1
bSK.wxXCkey=3
_(aPK,tQK)
}
var oVK=_n('c')
_rz(z,oVK,'id',20,e,s,gg)
_(lOK,oVK)
aPK.wxXCkey=1
aPK.wxXCkey=3
_(r,lOK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml'] = [$gwx3_XC_39, './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml'] = $gwx3_XC_39( './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml' );
	;__wxRoute = "packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.js";define("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("jN6c",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{jN6c:function(e,a,t){t.r(a);var s=t("Fcif"),o=t("eijD"),i=t("rqVN"),n=t("9Bnu"),c=t("DXqK"),d=t("rd5n"),r=getApp(),u={0:"card",1:"code"};Object(i.b)({options:{multipleSlots:!0},properties:{searchText:String,goodsList:Array,slg:String},data:{show:!0,isPutaway:!1,isClose:!1,isExpansion:!1,isGetCoupon:!1,themeClass:"th0",isAuthorized:!1,couponStatus:"unaccalimed",couponData:{},couponId:0,couponType:0,alias:0,logParams:{},countDownNum:10,iPhoneX:!1},attached(){var e=this;return Object(o.a)(function*(){var a=yield Object(n.a)(),t=a.mobile&&a.nicknameAndAvatar,s=yield r.getShopTheme();e.setYZData({themeClass:s.themeClass,isAuthorized:t,iPhoneX:"iPhone-X"===r.deviceType}),e.showCouponHandle()})()},methods:{setLogHandle(e){r.logger&&r.logger.log(e)},getViewLog(){return{et:"view",ei:"view",en:"搜索发券弹窗曝光",params:this.data.logParams}},getReceiveLog(){return{et:"click",ei:"click_receive",en:"立即领取按钮点击",params:this.data.logParams}},getUseLog(){return{et:"click",ei:"click_use",en:"去使用按钮点击",params:this.data.logParams}},putawayHandle(){this.setYZData({isPutaway:!0})},closeHandle(){this.setYZData({isClose:!0})},updateCouponData(e,a,t){void 0===t&&(t=!1);var s={value:e.value_copywriting||this.data.couponData.value,unit:e.unit_copywriting||this.data.couponData.unit,name:e.use_threshold_copywriting||this.data.couponData.name};if("unaccalimed"===a){var o=e.start_time,i=e.end_time;s.validTime=Object(c.d)(o,"YYYY.MM.DD")+"-"+Object(c.d)(i,"YYYY.MM.DD")}if("received"===a&&e.validEndTime){var n=e.validStartTime,d=e.validEndTime;s.validTime=Object(c.d)(n,"YYYY.MM.DD")+"-"+Object(c.d)(d,"YYYY.MM.DD"),s.validEndTime=e.validEndTime,e.validEndTime-+new Date<=1728e5&&delete s.validTime}this.setYZData({couponData:s,couponStatus:a}),t&&setTimeout(()=>{this.setYZData({isExpansion:!0,isGetCoupon:!0},500)})},showCouponHandle(){this.data.searchText&&this.getCouponData()},getCouponData(){var e=[];this.data.goodsList.forEach(a=>{var t,s;e.push(null==a||null==(t=a.actionOpt)||null==(s=t.loggerParams)?void 0:s.goods_id)});var a="search_rcmd",t={goodsIdList:e.slice(0,20).join(","),searchKeywords:this.data.searchText,source:a,bizName:a};r.request({path:"wscshop/ump/coupon/search-coupon.json",query:t}).then(e=>{e&&!e.show&&e.ab_trace_id&&(this.setYZData({logParams:{component:"search_coupon_popup",abTraceId:e.ab_trace_id,slg:this.data.slg}}),this.setLogHandle(this.getViewLog())),e&&e.show?(this.setYZData({alias:e.activity_alias,logParams:{component:"search_coupon_popup",abTraceId:e.ab_trace_id,slg:this.data.slg}}),this.data.isAuthorized?(this.updateCouponData(e,"unaccalimed",!1),this.getCoupons()):this.updateCouponData(e,"unaccalimed",!0),this.setLogHandle(this.getViewLog())):this.setYZData({show:!1})}).catch(e=>{this.setYZData({show:!1})})},receivedHandle(e){e&&e.detail&&this.setYZData({countDownNum:+e.detail<2?3:e.detail}),this.getCoupons(),this.setLogHandle(this.getReceiveLog())},useHandle(){this.useCoupons(),this.setLogHandle(this.getUseLog())},getCoupons(){var e={alias:this.data.alias,source:"search_rcmd",bizName:"search_rcmd"};r.request({path:"wscshop/ump/coupon/receive-search-coupon.json",data:e,method:"POST"}).then(e=>{if(e){var a={validEndTime:+e.valid_end_time,validStartTime:+e.valid_start_time};this.setYZData({couponId:e.coupon_id,couponType:e.coupon_type,isGetCoupon:!1}),this.updateCouponData(Object(s.a)({},a),"received",!0)}else wx.showToast({title:"领取失败",icon:"none"})}).catch(e=>{wx.showToast({title:e.msg||"领取失败",icon:"none"})})},useCoupons(){var e={couponId:this.data.couponId,groupType:u[this.data.couponType],searchKeyword:this.data.searchText};r.request({path:"wscump/coupon/coupon_use_redirect.json",query:e}).then(e=>{e&&(e.h5Url.indexOf("showcase/homepage")>-1?this.setYZData({isClose:!0}):Object(d.a)(e.weappUrl))}).catch(e=>{wx.showToast({title:e.msg||"领取失败",icon:"none"})})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.js'});require("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.js");$gwx3_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_40 || [];
function gz$gwx3_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isShowProducts']],[[7],[3,'isEmpty']]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_40=true;
var x=['./packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_40_1()
var cXK=_v()
_(r,cXK)
if(_oz(z,0,e,s,gg)){cXK.wxVkey=1
}
cXK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml'] = [$gwx3_XC_40, './packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml'] = $gwx3_XC_40( './packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.js";define("packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("PmE5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{PmE5:function(e,s,t){t.r(s);var r=t("7/pW"),o=t("VmHG");Object(r.a)({options:{styleIsolation:"shared"},data:{},properties:{},observers:{},attached(){Object(o.d)(this,["isEmpty","isShowProducts","goodsOpt"]),Object(o.b)(this,["handleRootTap"])},methods:{}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.js'});require("packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.js");$gwx3_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_41 || [];
function gz$gwx3_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRootTap'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'goodsOpt']],[3,'layoutOpt']],[3,'type']],[1,'list']],[1,'; background: #fff'],[1,'; background: #F5F5F5']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showRecommend']],[[7],[3,'isShowProducts']]],[[7],[3,'isSupportGoodsRecommend']]],[[7],[3,'recommendHasData']]])
Z([3,'onAfterload'])
Z([3,'search~rec'])
Z([1,20])
Z([[7],[3,'layoutConfig']])
Z([3,'van-toast'])
Z([3,'van-notify'])
Z([[2,'>'],[[6],[[6],[[7],[3,'goodsOpt']],[3,'items']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'goodsOpt']],[3,'items']])
Z([[7],[3,'keyword']])
Z([[7],[3,'slg']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b32-1']])
Z([1,true])
Z([3,'b32-8'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'protocolIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_41=true;
var x=['./packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_41_1()
var oZK=_mz(z,'view',['bindtap',0,'style',1],[],e,s,gg)
var c1K=_v()
_(oZK,c1K)
if(_oz(z,2,e,s,gg)){c1K.wxVkey=1
var a4K=_mz(z,'a',['bind:afterload',3,'bizName',1,'goodsNumber',2,'layoutConfig',3],[],e,s,gg)
_(c1K,a4K)
}
var t5K=_n('g')
_rz(z,t5K,'id',7,e,s,gg)
_(oZK,t5K)
var e6K=_n('h')
_rz(z,e6K,'id',8,e,s,gg)
_(oZK,e6K)
var o2K=_v()
_(oZK,o2K)
if(_oz(z,9,e,s,gg)){o2K.wxVkey=1
var b7K=_mz(z,'e',['goodsList',10,'searchText',1,'slg',2],[],e,s,gg)
_(o2K,b7K)
}
var l3K=_v()
_(oZK,l3K)
if(_oz(z,13,e,s,gg)){l3K.wxVkey=1
var o8K=_mz(z,'f',['cloudExcluded',14,'rmId',1],[],e,s,gg)
_(l3K,o8K)
}
var x9K=_n('d')
_(oZK,x9K)
var o0K=_n('c')
_(oZK,o0K)
var fAL=_mz(z,'b',['noAutoAuth',16,'zIndex',1],[],e,s,gg)
_(oZK,fAL)
c1K.wxXCkey=1
c1K.wxXCkey=3
o2K.wxXCkey=1
o2K.wxXCkey=3
l3K.wxXCkey=1
l3K.wxXCkey=3
_(r,oZK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml'] = [$gwx3_XC_41, './packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml'] = $gwx3_XC_41( './packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.js";define("packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("uFxa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{uFxa:function(e,o,t){t.r(o);var s=t("7/pW"),a=t("VmHG");Object(s.a)({options:{styleIsolation:"shared"},data:{protocolIndex:10001,noAutoAuth:!1},properties:{},observers:{},attached(){Object(a.d)(this,["keyword","isShowProducts","isSupportGoodsRecommend","recommendHasData","showRecommend","layoutConfig","slg","goodsOpt","showShareFloating","listQuery","totalAlias"]),Object(a.b)(this,["handleRootTap","setGoodsViewLog"])},methods:{onAfterload(e){var{detail:o}=e,{recommendList:t=[]}=o;t.length<=0?this.setYZData({recommendHasData:!1}):this.setGoodsViewLog(t,"search")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.js'});require("packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.js");$gwx3_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_42 || [];
function gz$gwx3_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRootTap'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'goodsOpt']],[3,'layoutOpt']],[3,'type']],[1,'list']],[1,'; background: #fff'],[1,'; background: linear-gradient(180deg, #FFF 20vh, #F5F5F5 50vh)']])
Z([3,'handleSearchClick'])
Z([3,'0'])
Z([3,'1'])
Z([3,'searchChange'])
Z([3,'searchFocus'])
Z([3,'searchDone'])
Z([[7],[3,'focused']])
Z([3,'height: 80rpx; border-radius: 4rpx; border-radius: var(--theme-radius-card, 999px) !important'])
Z([[7],[3,'inputValue']])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'hotSearchKeys']],[[2,'>'],[[6],[[7],[3,'hotSearchKeys']],[3,'length']],[1,0]]],[[6],[[7],[3,'hotSearchKeys']],[1,0]],[1,'搜索商品']])
Z([1,true])
Z([a,[3,'height: 100rpx; padding: 0 30rpx; background: '],[[2,'||'],[[7],[3,'searchbg']],[1,'#F2F2F2']],[3,';']])
Z([3,'round'])
Z(z[10])
Z([[2,'!'],[[7],[3,'isShowProducts']]])
Z([3,'onCloseTap'])
Z([3,'d42ff'])
Z([[2,'&&'],[[7],[3,'hotSearchKeys']],[[2,'>'],[[6],[[7],[3,'hotSearchKeys']],[3,'length']],[1,0]]])
Z([3,'onSearchKeyTap'])
Z([[7],[3,'hotSearchKeys']])
Z([3,'热门搜索'])
Z([[2,'&&'],[[7],[3,'searchHistory']],[[2,'>'],[[6],[[7],[3,'searchHistory']],[3,'length']],[1,0]]])
Z(z[20])
Z([[7],[3,'searchHistory']])
Z([3,'搜索历史'])
Z([3,'searchHandleClearHistory'])
Z([3,'c3d941'])
Z([3,'km__right-icon'])
Z([3,'#C8C9CC'])
Z([3,'display:block'])
Z([3,'delete'])
Z([3,'14px'])
Z([[7],[3,'isShowProducts']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b32-1']])
Z(z[12])
Z([3,'b32-4'])
Z(z[35])
Z([3,'SERACH_RANTA_CONFIG'])
Z([3,'b32-5'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_42=true;
var x=['./packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_42_1()
var hCL=_mz(z,'view',['bindtap',0,'style',1],[],e,s,gg)
var cEL=_n('b')
var aHL=_n('view')
_rz(z,aHL,'bindtap',2,e,s,gg)
var tIL=_mz(z,'e',[':positionShowMethod',3,':positionType',1,'bind:change',2,'bind:focus',3,'bind:search',4,'focus',5,'inputStyle',6,'keyword',7,'placeholder',8,'readonly',9,'searchStyle',10,'shape',11,'value',12],[],e,s,gg)
_(aHL,tIL)
_(cEL,aHL)
var oFL=_v()
_(cEL,oFL)
if(_oz(z,16,e,s,gg)){oFL.wxVkey=1
var eJL=_mz(z,'view',['bind:tap',17,'class',1],[],e,s,gg)
var bKL=_v()
_(eJL,bKL)
if(_oz(z,19,e,s,gg)){bKL.wxVkey=1
var xML=_mz(z,'a',['bind:click',20,'showKeys',1,'title',2],[],e,s,gg)
_(bKL,xML)
}
var oLL=_v()
_(eJL,oLL)
if(_oz(z,23,e,s,gg)){oLL.wxVkey=1
var oNL=_mz(z,'a',['bind:click',24,'showKeys',1,'title',2],[],e,s,gg)
var fOL=_mz(z,'view',['catch:tap',27,'class',1,'slot',2],[],e,s,gg)
var cPL=_mz(z,'f',['color',30,'customStyle',1,'name',2,'size',3],[],e,s,gg)
_(fOL,cPL)
_(oNL,fOL)
_(oLL,oNL)
}
bKL.wxXCkey=1
bKL.wxXCkey=3
oLL.wxXCkey=1
oLL.wxXCkey=3
_(oFL,eJL)
}
var lGL=_v()
_(cEL,lGL)
if(_oz(z,34,e,s,gg)){lGL.wxVkey=1
var hQL=_v()
_(lGL,hQL)
if(_oz(z,35,e,s,gg)){hQL.wxVkey=1
var oRL=_mz(z,'c',['isShowLayoutChange',36,'rmId',1],[],e,s,gg)
_(hQL,oRL)
}
hQL.wxXCkey=1
hQL.wxXCkey=3
}
oFL.wxXCkey=1
oFL.wxXCkey=3
lGL.wxXCkey=1
lGL.wxXCkey=3
_(hCL,cEL)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,38,e,s,gg)){oDL.wxVkey=1
var cSL=_mz(z,'d',['pageType',39,'rmId',1],[],e,s,gg)
_(oDL,cSL)
}
oDL.wxXCkey=1
oDL.wxXCkey=3
_(r,hCL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml'] = [$gwx3_XC_42, './packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml'] = $gwx3_XC_42( './packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.js";define("packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Ttd/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"Ttd/":function(e,s,t){t.r(s);var a=t("7/pW"),r=t("VmHG"),i=getApp();Object(a.a)({options:{styleIsolation:"shared"},data:{},properties:{},observers:{},attached(){Object(r.d)(this,["inputValue","keyword","focused","hotSearchKeys","isShowProducts","searchHistory","goodsOpt"]),Object(r.b)(this,["setVal","fetchProductList","handleRootTap"])},methods:{onCloseTap(){var{items:e=[]}=this.data.goodsOpt;e.length>0&&this.setVal({isShowProducts:!0})},onSearchKeyTap(e){var{detail:{text:s}}=e;s&&(setTimeout(()=>{this.setVal({keyword:s,inputValue:s})},100),this.searchDone({detail:s}))},searchChange(e){var{detail:s=""}=e;this.setVal({inputValue:s})},searchDone(e){var{detail:s=""}=e;this.setVal({keyword:s,page:1}),i.logger.log({et:"click",ei:"search",en:"搜索",params:{words:s}}),this.searchSaveHistory(s),this.fetchProductList()},searchFocus(){this.handleSearchClick(),this.setVal({isShowProducts:!1,focused:!0})},searchSaveHistory(e){if(e){var s=this.data.searchHistory.filter(s=>s!==e);s.unshift(e),s=s.slice(0,10),this.setVal({searchHistory:s}),wx.setStorage({key:"search-history",data:s})}},searchHandleClearHistory(){this.setVal({searchHistory:[]}),wx.removeStorage({key:"search-history"})},handleSearchClick(){wx.redirectTo({url:"/packages/shop/search-page/index?keepWords="+encodeURIComponent(this.data.inputValue)+"&isFromList=1"})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.js'});require("packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.js");$gwx3_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_43 || [];
function gz$gwx3_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'c964a4'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b32-1']]]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b32-1'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b32-6']]]])
Z(z[5])
Z([1,false])
Z(z[6])
Z([3,'b32-6'])
Z(z[19])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b32-7']]]])
Z(z[5])
Z(z[6])
Z([3,'b32-7'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b32-0']]])
Z(z[5])
Z(z[6])
Z([3,'b32-0'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b32-9']]]])
Z(z[5])
Z(z[6])
Z([3,'b32-9'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b32-10']]]])
Z(z[5])
Z(z[6])
Z([3,'b32-10'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b32-11']]]])
Z(z[5])
Z(z[6])
Z([3,'b32-11'])
Z(z[5])
Z([3,'van-toast'])
Z([1,true])
Z(z[5])
Z([3,'van-dialog'])
Z(z[45])
Z(z[5])
Z(z[44])
Z(z[5])
Z(z[47])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_43=true;
var x=['./packages/goods-list/search-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_43_1()
var lUL=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var aVL=_n('view')
_rz(z,aVL,'style',2,e,s,gg)
var tWL=_n('view')
_rz(z,tWL,'class',3,e,s,gg)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,4,e,s,gg)){eXL.wxVkey=1
var x1L=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(eXL,x1L)
}
var bYL=_v()
_(tWL,bYL)
if(_oz(z,8,e,s,gg)){bYL.wxVkey=1
var o2L=_mz(z,'b',['bind:_init',9,'nr',1,'rmId',2],[],e,s,gg)
_(bYL,o2L)
}
var f3L=_n('view')
_rz(z,f3L,'class',12,e,s,gg)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,13,e,s,gg)){c4L.wxVkey=1
var a0L=_mz(z,'c',['bind:_init',14,'nr',1,'rmId',2],[],e,s,gg)
_(c4L,a0L)
}
var h5L=_v()
_(f3L,h5L)
if(_oz(z,17,e,s,gg)){h5L.wxVkey=1
var tAM=_mz(z,'g',['bind:_init',18,'needBindRelation',1,'nr',2,'rmId',3,'showGoodsDetail',4],[],e,s,gg)
_(h5L,tAM)
}
var o6L=_v()
_(f3L,o6L)
if(_oz(z,23,e,s,gg)){o6L.wxVkey=1
var eBM=_mz(z,'h',['bind:_init',24,'nr',1,'rmId',2],[],e,s,gg)
_(o6L,eBM)
}
var c7L=_v()
_(f3L,c7L)
if(_oz(z,27,e,s,gg)){c7L.wxVkey=1
var bCM=_mz(z,'i',['bind:_init',28,'nr',1,'rmId',2],[],e,s,gg)
_(c7L,bCM)
}
var o8L=_v()
_(f3L,o8L)
if(_oz(z,31,e,s,gg)){o8L.wxVkey=1
var oDM=_mz(z,'j',['bind:_init',32,'nr',1,'rmId',2],[],e,s,gg)
_(o8L,oDM)
}
var l9L=_v()
_(f3L,l9L)
if(_oz(z,35,e,s,gg)){l9L.wxVkey=1
var xEM=_mz(z,'k',['bind:_init',36,'nr',1,'rmId',2],[],e,s,gg)
_(l9L,xEM)
}
c4L.wxXCkey=1
c4L.wxXCkey=3
h5L.wxXCkey=1
h5L.wxXCkey=3
o6L.wxXCkey=1
o6L.wxXCkey=3
c7L.wxXCkey=1
c7L.wxXCkey=3
o8L.wxXCkey=1
o8L.wxXCkey=3
l9L.wxXCkey=1
l9L.wxXCkey=3
_(tWL,f3L)
var oZL=_v()
_(tWL,oZL)
if(_oz(z,39,e,s,gg)){oZL.wxVkey=1
var oFM=_mz(z,'d',['bind:_init',40,'nr',1,'rmId',2],[],e,s,gg)
_(oZL,oFM)
}
eXL.wxXCkey=1
eXL.wxXCkey=3
bYL.wxXCkey=1
bYL.wxXCkey=3
oZL.wxXCkey=1
oZL.wxXCkey=3
_(aVL,tWL)
var fGM=_mz(z,'l',['bind:_init',43,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(aVL,fGM)
var cHM=_mz(z,'m',['bind:_init',46,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(aVL,cHM)
var hIM=_mz(z,'e',['bind:_init',49,'id',1],[],e,s,gg)
_(aVL,hIM)
var oJM=_mz(z,'f',['bind:_init',51,'id',1],[],e,s,gg)
_(aVL,oJM)
_(lUL,aVL)
_(r,lUL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/index.wxml'] = [$gwx3_XC_43, './packages/goods-list/search-result/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/index.wxml'] = $gwx3_XC_43( './packages/goods-list/search-result/index.wxml' );
	;__wxRoute = "packages/goods-list/search-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/search-result/index.js";define("packages/goods-list/search-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("IFOY",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{AiY9:function(e,a){},IFOY:function(e,a,t){t.r(a);t("BIHN"),t("EpCc")},JIO9:function(e,a,t){t.d(a,"a",function(){return S});var i=t("+I+c"),n=t("Fcif"),o=t("9ZMt"),s=t("US/N"),r=t("hHpg"),l=t("xers"),c=t.n(l),d=t("w2Y9"),u=t.n(d),p=t("tuFO"),m=t.n(p),g=t("ONqW"),v=e=>{var{videoDynamicParams:a,linkTitle:t}=e;return Object(n.a)({},a,{image_url:null==e?void 0:e.imageUrl,link_title:t})},f=t("YeA1"),h=t("7WUL"),b=t("tmLU"),O=(t("4jn8"),t("2wjL")),j=t("R18q"),_=o.default.getApp();function y(e){var a=_.getKdtId();Object(b.c)({navigatePath:"retail-shelf",navigateCb:t=>{setTimeout(()=>{j.a.mark.start("retail_shelf_init_"+_.globalData.shelfParams.mode),j.a.mark.start("retail_shelf_config");var i="/"+e+"&prefetchKey="+t+"&prefetchKdtId="+a;o.default.$native.navigateTo({url:i})},150)},prefetchCb:()=>{var a,{mode:t,filter:i}=O.a.getAll(e)||{};return 0!==t||i?Promise.reject():(a={mode:t},Object(s.default)({path:"retail/h5/miniprogram/shelf-config/getFirstLevelConfigs",method:"POST",data:Object(n.a)({},a,{useSwitch:"v2",supportUnavailableGoods:2})}))}})}var k=(e,a)=>{o.default.$native.getSetting({success:t=>{var i=t.authSetting["scope.userLocation"];void 0===i||!0===i?o.default.$native.getLocation({type:"gcj02",fail:()=>{null!=a&&a.handleShowAuthDialog&&a.handleShowAuthDialog()},success:()=>{y(e)}}):!1===i&&y(e)}})},C=(e,a)=>{var{linkType:t,linkUrl:i}=e;[h.c.SELF,h.c.TAKEOUT,h.c.SaleToday,h.c.SaleAdvance].includes(t)?(_.globalData.shelfParams={mode:h.d[t]},k(h.e[t],a)):[h.c.SCAN_GO,h.c.FREE_GO].includes(t)?(j.a.mark.start("scan_order_decorate"),o.default.navigate({url:"/"+i})):[h.c.SHELF_GOODS,h.c.SHELF_GROUP].includes(t)?(e=>{var{linkId:a,linkType:t,alias:i,extraData:n={}}=e,o="shelf_goods"===t,s=((e,a,t)=>e&&a&&t?a.includes(1)&&t.includes(1)?0:1:0)(o,n[o?"groupSupportDeliveryType":"deliveryType"],o?n.goodSupportDeliveryType:[1,2,3]),r={mode:s};_.globalData.shelfParams={mode:s},"shelf_goods"===t&&Object.assign(r,{fromShared:1,sharedGoodsIdProp:a,sharedGoodsAliasProp:i}),k(u.a.add(h.f,r))})(e):t===h.c.WX_SCAN_CODE&&(_.logger&&_.logger.log({et:"custom",ei:"click_wx_scan_code",en:"点击扫一扫链接"}),wx.scanCode({success:e=>{e.path?(Object(r.a)({type:"success",message:"识别成功，正在跳转",duration:0}),wx.navigateTo({url:"/"+e.path,complete:()=>{r.a.clear()}})):r.a.fail("仅能扫此商家桌码/店铺码哦")},fail:()=>{r.a.error("识别失败")}}))},w=["type"],T=["/pages/home/dashboard/index","/pages/goods/cart/index","/pages/usercenter/dashboard/index","/pages-retail/usercenter/dashboard-v2/index"],x=e=>{e&&o.default.navigate({url:e})},S=function(e,a){void 0===a&&(a={});var{dmc:t}=Object(f.a)(),{type:l=""}=e,d="",p=!1,{alias:b,linkType:O="",linkId:j="",linkUrl:_="",linkTitle:y="",extraData:k={},query:S={},goodsAlias:L}=e,{kdtId:P,banner_id:I,imageUrl:A,goodsPreloadOpt:D,title:U}=a,$={kdt_id:P},G={};if(I&&(G.banner_id=I),"chat"===(l=O||l));else if("homepage"===l)t.switchTab("Home",Object(n.a)({},G,$)).catch(()=>{t.navigate("Home",Object(n.a)({},G,$))});else if("goods"===l&&b){var{image:M={}}=D||{};t.navigate("GoodsDetail",Object(n.a)({alias:b},S,G),{bizParams:{alias:b,image:{url:A||M.url,width:M.width,height:M.height},title:U}})}else if("feature"===l&&b)t.navigate("Feature",Object(n.a)({alias:b},G));else if("tag"===l){var q=b?{alias:b}:u.a.getAll(_);q.alias&&t.navigate("GoodsTag",Object(n.a)({alias:q.alias,title:y},G))}else if("cart"===l)t.switchTab("Cart",Object(n.a)({},G,$)).catch(()=>{t.navigate("Cart",Object(n.a)({},G,$))});else if("usercenter"===l)t.switchTab("Usercenter",Object(n.a)({},G,$)).catch(()=>{t.navigate("Usercenter",Object(n.a)({},G,$))});else if("shopnote"===l)t.switchTab("Shopnote",Object(n.a)({},G,$)).catch(()=>{t.navigate("Shopnote",Object(n.a)({},G,$))});else if("allgoods"===l)t.navigate("AllGoodsList",Object(n.a)({title:y},G));else if("coupon"===l)t.navigate("CouponDetail",Object(n.a)({id:e.link_id||e.linkId,type:7===(e.coupon_type||e.couponType)?"promocard":""},G));else if("point_card"===l)x("/packages/pointstore/goods-details/index?goods_id="+e.pointGoodsId+"&"+I+"="+I);else if("pointsstore"===l)t.navigate("PointGoodsList",Object(n.a)({},G,$));else if("seckill"===l)t.navigate("Seckill",Object(n.a)({alias:b},L?{goodsAlias:L}:{},G));else if("bargain"===l)t.navigate("GoodsDetail",Object(n.a)({alias:b,umpType:e.umpType||"",activityId:e.activityId},G));else if("paidcolumn"===l)t.navigate("PaidContentColumn",Object(n.a)({alias:b},G));else if("paidcontent"===l)t.navigate("PaidContentContent",Object(n.a)({alias:b},G));else if("mypaidcontent"===l)t.navigate("PaidContentList",Object(n.a)({},G,$));else if("paidlive"===l)t.navigate("PaidContentLive",Object(n.a)({alias:b},G));else if("allcourse"===l)t.navigate("EduGoodsList",Object(n.a)({},G,$));else if("course"===l||"educourse"===l||"allofflinecourse"===l||"eduappointment"===l||"course_group"===l||"course_category"===l||"edumoments"===l){var F=_.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5");t.navigate("EduWebview",Object(n.a)({targetUrl:F},G))}else if("link"===l){var{linkUrl:E}=e;E&&/mp.weixin.qq.com\/s/.test(E)&&t.navigate("CommonWebview",Object(n.a)({src:E},G))}else if("weapplink"===l&&"1"===k.linkType){"/"!==(d=k.myWeappLink)[0]&&(d="/"+d);var R=d.split("?")[0];if(T.indexOf(R)>-1&&(p=!0),0===(d=u.a.remove(d,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var N=u.a.getAll(d);if(N.weappSharePath){var W=decodeURIComponent(N.weappSharePath);W=u.a.remove(W,"shopAutoEnter"),N.weappSharePath=W,d=u.a.add("/pages/common/blank-page/index",N)}}if(!c()(a)&&!p){var{banner_id:H}=a;d=u.a.add(d,{banner_id:H})}o.default.navigate({url:d}).catch(()=>{wx.reLaunch({url:d})})}else if("weapplink"===l&&"2"===k.linkType)+k.useShortLink||+k.use_short_link?o.default.$native.navigateToMiniProgram({shortLink:k.shortLink||k.short_link}):o.default.$native.navigateToMiniProgram({appId:k.otherWeappAppid||k.other_weapp_appid,path:k.otherWeappLink||k.other_weapp_link});else if("calendar_checkin"===l)t.navigate("Checkin",Object(n.a)({},$,G));else if("zodiac"===l)t.navigate("LuckyLottery",Object(n.a)({alias:b},G));else if("shopnote_detail"===l)t.navigate("ShopnoteDetail",Object(n.a)({noteAlias:b},G));else if("mp_article"===l)t.navigate("MpArticle",Object(n.a)({noteAlias:b},G));else if("hotellist"===l||"recharge_center"===l||"point_coupon"===l||"room_typelist"===l||"combolist"===l)t.navigate("CommonWebview",Object(n.a)({src:_},G));else if("period_list"===l)t.navigate("PeriodBuyList",Object(n.a)({},$,G));else if("point_store"===l)t.navigate("PointGoodsList",Object(n.a)({},$,G));else if("groupon"===l||"collector_card"===l||"gift_card"===l)_&&o.default.navigate({url:_});else if("weapp_marketing_page"===l||"marketing_page"===l)t.navigate("MarketingPage",Object(n.a)({},$,G,{id:k.id||""}));else if("survey"===l||"guaguale"===l||"history"===l)x("");else if("video_number"===l){var Y=o.default.$native.getStorageSync("channelsLiveInfo")||"";if(!Y)return;var{feedId:K,nonceId:B}=JSON.parse(Y);o.default.$native.openChannelsLive&&o.default.$native.openChannelsLive({feedId:K,nonceId:B,finderUserName:j})}else if("social_fans"===l){var{qrcode:z}=e,J=m()(u.a.add("/v3/message/live-qrcode/member",{kdtId:P,activitiesId:z}),"h5",P);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(J)})}else if("weapp_web_link"===l)x(u.a.add(_));else{if("red-package"===l)return o.default.$native.showRedPackage({url:_}),{};if("member_code"===l)o.default.$native.navigateTo({url:"/packages/member-code/index"});else if("vipcenter"===l)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/free/index"});else if("pay_vipcenter"===l)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/plus/index"});else if("shop_ranking_list"===l){var{tabType:V}=e;if(V){var Z=m()(u.a.add("/wscshop/showcase/shop-ranking-list",{type:V}),"h5",P);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(Z)})}}else if("video_number_dynamic"===l){var{}=e,Q=Object(i.a)(e.videoDynamicParams,w);(e=>{var a=v(e);Object(g.a)().log({et:"click",ei:"wxvideo_video_click",en:"视频号动态点击",params:a})})(e),o.default.$native.openChannelsActivity&&o.default.$native.openChannelsActivity(Object(n.a)({},Q,{success:()=>{(e=>{var a=v(e);Object(g.a)().log({et:"custom",ei:"wxvideo_video_jump_success",en:"视频号动态跳转成功",params:a})})(e)},fail:a=>{((e,a)=>{var t=v(e);Object(g.a)().log({et:"custom",ei:"wxvideo_video_jump_fail",en:"视频号动态跳转失败",params:Object(n.a)({},t,{error_msg:null==a?void 0:a.errMsg})})})(e,a)}}))}else if("storelist"===l||"nearby_store_way"===l)o.default.$native.navigateTo({url:"/packages/shop/physical-store/index"});else if("goods_classify"===l)t.navigate("CommonWebview",Object(n.a)({src:_},G));else if(Object.values(h.c).includes(l)){var{context:X}=a;C(e,X)}else["booking_mall","express_mall"].includes(l)&&Object(s.default)({method:"GET",path:"wscdeco/decorate-api/getMallFeatureByType.json",data:{type:l}}).then(e=>{var{alias:a}=e;a?t.navigate("Feature",{alias:a}):Object(r.a)("未启用相关微页面")})}}},"K0L/":function(e,a){},LniI:function(e,a){},P1Ym:function(e,a){},RmQ0:function(e,a){},cqgp:function(e,a,t){var i=function(){return(i=Object.assign||function(e){for(var a,t=1,i=arguments.length;t<i;t++)for(var n in a=arguments[t])Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n]);return e}).apply(this,arguments)};a.a=function(e){var a=e.profitRange,t=void 0===a?[]:a,n=e.commissionSendType,o=void 0===n?0:n,s=e.customPointsName,r=void 0===s?"积分":s,l=e.commissionConfigDTO,c=t[0],d=t[1],u=function(e){var a=e.sendType,t=e.pointsName,i=e.config,n=e.maxCommission,o=e.minCommission,s=!!a;if(s&&i){var r=i.everyMoneyFen,l=void 0===r?0:r,c=i.points,d=void 0===c?0:c;n=parseInt(String(Math.floor(n/l)*d),10),o=parseInt(String(Math.floor(o/l)*d),10)}else n/=100,o/=100;return{maxCommissionStr:s?""+n+t:"¥"+n,minCommissionStr:s?""+o+t:"¥"+o,maxCommissionAmount:n,minCommissionAmount:o}}({sendType:o,pointsName:r,config:l,maxCommission:d=d||c,minCommission:c}),p=u.maxCommissionStr,m=u.minCommissionStr,g=u.maxCommissionAmount,v=g!==u.minCommissionAmount,f={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+m+" - "+p,commissionRange:t,maxCommission:g,unit:r,maxCommissionStr:g>0?p:"",isMultiCommission:v};return i(i({},f),{compatibleCommissionText:v?f.commissionRangeText:f.commissionText,compatibleCommission:v?m+" - "+p:p})}},cxMM:function(e,a){},gc3r:function(e,a,t){t.d(a,"b",function(){return u}),t.d(a,"a",function(){return p});var i=t("Fcif"),n=t("jA1y"),o=t("vgcL"),s=t("2wjL"),r=t("u8kV"),l=t("rDSc"),c=t("8B9M"),d=function(e,a){e||!1!==a.isNeedShareMore&&this.setYZData({salesman:a})},u=e=>{var a=Object(l.a)(Object(i.a)({},e,{path:e.url}),"url");return Object(n.c)(a)},p=function(e){var{scene:a,sst:t,gst:n,getSalesmanData:l=d,query:p}=e,m=Object(c.a)()||{},g=m.getToken()||{},{route:v="",options:f={}}=Object(r.d)(),h=p||f,b=s.a.add(v,h),O={gst:n=n||Object(o.e)(a),sst:t,sourceUrl:b},{yzUserId:j}=g;Object(o.f)({url:b,logParams:m.logger.getLogParams&&m.logger.getLogParams(),userId:j,request:u}),Object(o.a)(Object(i.a)({},O)),Object(o.b)({},l.bind(this))}},jHjV:function(e,a,t){function i(e,a,t){for(var i=a.split("."),n=e,o=0;o<i.length-1;o++){var s=i[o];Object.prototype.hasOwnProperty.call(n,s)&&"object"==typeof n[s]||(n[s]={}),n=n[s]}n[i[i.length-1]]=t}t.d(a,"a",function(){return i})},ygrD:function(e,a,t){t.d(a,"a",function(){return o});var i=t("K0L/"),n=t.n(i);class o{constructor(e){this.ctx=e.ctx,this.initCloudData()}initCloudData(){}}o.widgets={Main:n()}}}));
},{isPage:true,isComponent:true,currentFile:'packages/goods-list/search-result/index.js'});require("packages/goods-list/search-result/index.js");$gwx3_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_44 || [];
function gz$gwx3_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b9-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b32-5']]],[[2,'==='],[[7],[3,'rmId']],[1,'b10-7']]])
Z([[7],[3,'goodsOpt']])
Z([3,'showcaseHandleGoodsBuy'])
Z([3,'handleItemClick'])
Z([3,'handleItemImageLoaded'])
Z([[7],[3,'kdt_id']])
Z([[7],[3,'uuid']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_44=true;
var x=['./packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_44_1()
var oLM=_v()
_(r,oLM)
if(_oz(z,0,e,s,gg)){oLM.wxVkey=1
var lMM=_mz(z,'a',['_opt',1,'bind:button-click',1,'bind:item-click',2,'bind:on-item-image-loaded',3,'kdtId',4,'uuid',5],[],e,s,gg)
_(oLM,lMM)
}
oLM.wxXCkey=1
oLM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'] = [$gwx3_XC_44, './packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'] = $gwx3_XC_44( './packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js";define("packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("QJL9",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{QJL9:function(e,s,t){t.r(s);var o=t("7/pW"),d=t("oNZJ"),a=t("9mFz"),r=getApp(),i={TAG_CONFIG:d.o,ALL_GOODS_CONFIG:d.b,SERACH_RANTA_CONFIG:d.k};Object(o.a)({data:{kdt_id:r.getKdtId(),uuid:"",goodsOpt:d.b},properties:{pageType:{type:String,observer:"pageTypeChange"}},observers:{},methods:{pageTypeChange(e){this.setYZData({goodsOpt:i[e]})},handleItemImageLoaded(e){void 0===e&&(e={}),this.ctx.process.invoke("handleItemImageLoaded",e)},handleItemClick(e){this.ctx.process.invoke("handleItemClick",e)},showcaseHandleGoodsBuy(e){this.ctx.process.invoke("showcaseHandleGoodsBuy",e)}},attached(){Object(a.b)(this,["uuid","goodsOpt"])}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js'});require("packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js");$gwx3_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_45 || [];
function gz$gwx3_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChangeLayoutType'])
Z([3,'handleFilterChange'])
Z([3,'filters'])
Z([[7],[3,'layoutType']])
Z([[7],[3,'filters']])
Z([[7],[3,'isShowLayoutChange']])
Z([3,'theme-border-color'])
Z([[7],[3,'themeClass']])
Z([3,'theme-color'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_45=true;
var x=['./packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_45_1()
var tOM=_mz(z,'a',['bind:handleChangeLayoutType',0,'bindchange',1,'class',1,'currentLayoutType',2,'filters',3,'isShowLayoutChange',4,'themeBorderColor',5,'themeClass',6,'themeColor',7],[],e,s,gg)
_(r,tOM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'] = [$gwx3_XC_45, './packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'] = $gwx3_XC_45( './packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js";define("packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("lORy",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lORy:function(t,e,a){a.r(e);var o=a("Fcif"),i=a("7/pW"),s=a("9mFz"),r=a("oNZJ");Object(i.a)({data:{filters:[{title:"综合",value:""},{title:"上新",value:"createdTime"}],layoutType:"two",themeClass:""},properties:{isShowLayoutChange:{type:Boolean,value:!1}},methods:{handleFilterChange(t){this.ctx.process.invoke("handleFilterChange",t)},handleChangeLayoutType(){var t="two"===this.data.goodsOpt.layoutOpt.type;if(this.data.goodsOpt.items.length){this.setYZData({layoutType:t?"one":"two"});var e={};this.data.goodsOpt.isTagPage||(t?e.default=Object(o.a)({},Object(r.n)({oneHeight:16,twoWidth:16,threeWidth:73,threeMargin:"60px 0 12px 0",areaHeight:0}),{layoutType:"one",layout:"horizontal"}):e.two=Object(r.n)());var a=t?{type:"one",itemMargin:16,layoutMargin:12}:{type:"two",itemMargin:8,layoutMargin:8};this.ctx.process.invoke("handleChangeLayoutType",{"goodsOpt.itemCardOpt.type":"card","goodsOpt.itemCardOpt.layout":t?"horizontal":"vertical","goodsOpt.itemCardOpt.layoutType":t?"one":"two","goodsOpt.layoutOpt":Object(o.a)({},this.data.goodsOpt.layoutOpt,a),"goodsOpt.skeletonOpt":e})}}},observers:{},attached(){this.setYZData({commonFilters:this.data.filters.map(t=>Object(o.a)({},t)),currentFilter:parseInt(this.data.defaultFilter,10)}),Object(s.b)(this,["filters","themeClass","goodsOpt"])}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js'});require("packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js");$gwx3_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_46 || [];
function gz$gwx3_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRootTap'])
Z([3,'c34be9'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'goodsOpt']],[3,'layoutOpt']],[3,'type']],[1,'one']],[1,'; background: #fff'],[1,'; background: linear-gradient(180deg, #FFF 20vh, #F5F5F5 50vh)']])
Z([[7],[3,'hasLoaded']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b10-2']])
Z([3,'b10-3'])
Z([1,3])
Z(z[3])
Z([[7],[3,'navBarHeight']])
Z([a,[3,'height: '],[[7],[3,'stickyHeight']],[3,'px']])
Z([[7],[3,'showSearchBar']])
Z(z[4])
Z([3,'b10-5'])
Z([[2,'>'],[[6],[[7],[3,'groupData']],[3,'length']],[1,1]])
Z([3,'c5195f'])
Z([[7],[3,'activeName']])
Z([3,'handleTabChange'])
Z([3,'var(--general, #2f2f34)'])
Z([3,'c5db8d'])
Z([1,false])
Z([3,'28px'])
Z([3,'custom-nav-class'])
Z([1,1])
Z([3,'#323233'])
Z([3,'#969799'])
Z([[7],[3,'groupData']])
Z([3,'alias'])
Z([[6],[[7],[3,'item']],[3,'alias']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'subtitle']],[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'nav-right'])
Z([3,'showAllGroup'])
Z([3,'c0851f'])
Z([[2,'?:'],[[7],[3,'isAllGroupShow']],[1,'arrow-up'],[1,'arrow-down']])
Z(z[19])
Z([3,'fb563'])
Z([1,11])
Z([3,'onCloseDropdown'])
Z([3,'js-dropdown-item'])
Z(z[25])
Z(z[26])
Z([3,'handleClickTag'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'alias']],[[7],[3,'activeName']]],[1,'c3b12b c5cd35'],[1,'c3b12b']])
Z(z[27])
Z([1,true])
Z(z[4])
Z([3,'b10-6'])
Z(z[4])
Z([3,'b10-4'])
Z(z[4])
Z([3,'TAG_CONFIG'])
Z([3,'b10-7'])
Z([[7],[3,'isEmpty']])
Z(z[4])
Z([3,'b10-1'])
Z(z[4])
Z([3,'b10-8'])
Z([3,'van-toast'])
Z([3,'van-notify'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'protocolIndex']])
Z(z[4])
Z(z[43])
Z([3,'b10-13'])
Z([1,5])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_46=true;
var x=['./packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_46_1()
var bQM=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var oRM=_v()
_(bQM,oRM)
if(_oz(z,3,e,s,gg)){oRM.wxVkey=1
var oZM=_n('a')
var l1M=_v()
_(oZM,l1M)
if(_oz(z,4,e,s,gg)){l1M.wxVkey=1
var a2M=_mz(z,'n',['rmId',5,'shareFrom',1],[],e,s,gg)
_(l1M,a2M)
}
l1M.wxXCkey=1
l1M.wxXCkey=3
_(oRM,oZM)
}
var xSM=_v()
_(bQM,xSM)
if(_oz(z,7,e,s,gg)){xSM.wxVkey=1
var t3M=_n('a')
_rz(z,t3M,'offsetTop',8,e,s,gg)
var e4M=_n('view')
_rz(z,e4M,'style',9,e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,10,e,s,gg)){b5M.wxVkey=1
var o8M=_v()
_(b5M,o8M)
if(_oz(z,11,e,s,gg)){o8M.wxVkey=1
var f9M=_n('l')
_rz(z,f9M,'rmId',12,e,s,gg)
_(o8M,f9M)
}
o8M.wxXCkey=1
o8M.wxXCkey=3
}
var o6M=_v()
_(e4M,o6M)
if(_oz(z,13,e,s,gg)){o6M.wxVkey=1
var c0M=_n('view')
_rz(z,c0M,'class',14,e,s,gg)
var hAN=_mz(z,'e',['active',15,'bind:change',1,'color',2,'customClass',3,'ellipsis',4,'lineWidth',5,'navClass',6,'swipeThreshold',7,'titleActiveColor',8,'titleInactiveColor',9],[],e,s,gg)
var oBN=_v()
_(hAN,oBN)
var cCN=function(lEN,oDN,aFN,gg){
var eHN=_mz(z,'d',['name',27,'title',1],[],lEN,oDN,gg)
_(aFN,eHN)
return aFN
}
oBN.wxXCkey=4
_2z(z,25,cCN,e,s,gg,oBN,'item','index','alias')
var bIN=_n('view')
_rz(z,bIN,'slot',29,e,s,gg)
var oJN=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var xKN=_n('c')
_rz(z,xKN,'name',32,e,s,gg)
_(oJN,xKN)
_(bIN,oJN)
_(hAN,bIN)
_(c0M,hAN)
var oLN=_mz(z,'f',['closeOnClickOutside',33,'customClass',1,'zIndex',2],[],e,s,gg)
var fMN=_mz(z,'g',['bind:close',36,'class',1],[],e,s,gg)
var cNN=_v()
_(fMN,cNN)
var hON=function(cQN,oPN,oRN,gg){
var aTN=_mz(z,'b',['bindtap',40,'customClass',1,'data-key',2,'round',3],[],cQN,oPN,gg)
_(oRN,aTN)
return oRN
}
cNN.wxXCkey=4
_2z(z,38,hON,e,s,gg,cNN,'item','index','alias')
_(oLN,fMN)
_(c0M,oLN)
_(o6M,c0M)
}
var x7M=_v()
_(e4M,x7M)
if(_oz(z,44,e,s,gg)){x7M.wxVkey=1
var tUN=_n('m')
_rz(z,tUN,'rmId',45,e,s,gg)
_(x7M,tUN)
}
b5M.wxXCkey=1
b5M.wxXCkey=3
o6M.wxXCkey=1
o6M.wxXCkey=3
x7M.wxXCkey=1
x7M.wxXCkey=3
_(t3M,e4M)
_(xSM,t3M)
}
var oTM=_v()
_(bQM,oTM)
if(_oz(z,46,e,s,gg)){oTM.wxVkey=1
var eVN=_n('p')
_rz(z,eVN,'rmId',47,e,s,gg)
_(oTM,eVN)
}
var fUM=_v()
_(bQM,fUM)
if(_oz(z,48,e,s,gg)){fUM.wxVkey=1
var bWN=_mz(z,'o',['pageType',49,'rmId',1],[],e,s,gg)
_(fUM,bWN)
}
var cVM=_v()
_(bQM,cVM)
if(_oz(z,51,e,s,gg)){cVM.wxVkey=1
}
var hWM=_v()
_(bQM,hWM)
if(_oz(z,52,e,s,gg)){hWM.wxVkey=1
var oXN=_n('s')
_rz(z,oXN,'rmId',53,e,s,gg)
_(hWM,oXN)
}
var oXM=_v()
_(bQM,oXM)
if(_oz(z,54,e,s,gg)){oXM.wxVkey=1
var xYN=_n('q')
_rz(z,xYN,'rmId',55,e,s,gg)
_(oXM,xYN)
}
var oZN=_n('t')
_rz(z,oZN,'id',56,e,s,gg)
_(bQM,oZN)
var f1N=_n('u')
_rz(z,f1N,'id',57,e,s,gg)
_(bQM,f1N)
var c2N=_mz(z,'h',['noAutoAuth',58,'zIndex',1],[],e,s,gg)
_(bQM,c2N)
var h3N=_n('j')
_(bQM,h3N)
var o4N=_n('i')
_(bQM,o4N)
var cYM=_v()
_(bQM,cYM)
if(_oz(z,60,e,s,gg)){cYM.wxVkey=1
var c5N=_mz(z,'r',['cloudExcluded',61,'rmId',1],[],e,s,gg)
_(cYM,c5N)
}
var o6N=_n('k')
_rz(z,o6N,'source',63,e,s,gg)
_(bQM,o6N)
oRM.wxXCkey=1
oRM.wxXCkey=3
xSM.wxXCkey=1
xSM.wxXCkey=3
oTM.wxXCkey=1
oTM.wxXCkey=3
fUM.wxXCkey=1
fUM.wxXCkey=3
cVM.wxXCkey=1
hWM.wxXCkey=1
hWM.wxXCkey=3
oXM.wxXCkey=1
oXM.wxXCkey=3
cYM.wxXCkey=1
cYM.wxXCkey=3
_(r,bQM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml'] = [$gwx3_XC_46, './packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml'] = $gwx3_XC_46( './packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.js";define("packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("PjTC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{PjTC:function(t,e,a){a.r(e);var o=a("7/pW"),s=a("VmHG"),r=a("9mFz");Object(o.a)({data:{protocolIndex:10001,noAutoAuth:!1,showShopStatus:!0,showServiceDue:!1,isRetailShelf:!1,themeTag:{},themeColors:{},tagStyle:""},properties:{},observers:{},attached(){Object(r.b)(this,["themeTag","themeColors"]),Object(s.d)(this,["isEmpty","showSearchBar","orderBy","hasLoaded","activeName","groupData","isAllGroupShow","navBarHeight","goodsOpt","stickyHeight"]),this.handleTagStyle(),Object(s.b)(this,["setVal","fetchProductList","handleRootTap"])},methods:{showAllGroup(){var{isAllGroupShow:t}=this.data;this.setVal({isAllGroupShow:!t}),this.selectComponent(".js-dropdown-item").toggle(!t)},handleTabChange(t){this.setVal({page:1,activeName:t.detail.name}),setTimeout(()=>{wx.pageScrollTo({scrollTop:0,duration:0}),this.fetchProductList()},0),this.data.isAllGroupShow&&this.showAllGroup()},handleClickTag(t){var{key:e}=t.currentTarget.dataset;this.setVal({page:1,activeName:e}),setTimeout(()=>{wx.pageScrollTo({scrollTop:0,duration:0}),this.fetchProductList()},0),this.showAllGroup()},handleTagStyle(){var{themeTag:t,themeColors:e}=this.data,a=t.plain?e["tag-text"]:"transparent",o=t.plain?"#DCDEE0":"transparent",s=t.plain?"#fff":e["neutral-bg-main"]||"#f7f8fa",r=t.plain?"#fff":e["tag-bg"]||"#f7f8fa";this.setYZData({tagStyle:"--tag-active-border: "+a+"; --tag-border: "+o+"; --tag-bg: "+s+"; --tag-active-bg: "+r})},onCloseDropdown(){var{isAllGroupShow:t}=this.data;t&&this.setVal("isAllGroupShow",!t)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.js'});require("packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.js");$gwx3_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_47 || [];
function gz$gwx3_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handleSearch'])
Z([[7],[3,'searchConfig']])
Z(z[0])
Z([3,'border-radius: var(--theme-radius-card, 4rpx) !important'])
Z([3,'搜索商品'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_47=true;
var x=['./packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_47_1()
var a8N=_mz(z,'a',['alignLeft',0,'bindtap',1,'componentData',1,'disabled',2,'inputStyle',3,'placeholder',4],[],e,s,gg)
_(r,a8N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml'] = [$gwx3_XC_47, './packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml'] = $gwx3_XC_47( './packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.js";define("packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/jyq",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/jyq":function(e,r,o){o.r(r);var t=o("7/pW");Object(t.a)({data:{searchConfig:{border_style_color:"#f9f9f9",border_style_height:40,border_style_method:"0",color:"#fff",hot_search_keys:[],hot_search_keys_new:[],position_show_method:"1",position_type:"1",show_search_component:"1",text_align_method:"0",text_color:"#999",type:"search",z_index:121}},properties:{},observers:{},attached(){},methods:{}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.js'});require("packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.js");$gwx3_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_48 || [];
function gz$gwx3_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'iconUrl']])
Z([[7],[3,'listQuery']])
Z([[7],[3,'showShareFloating']])
Z([[7],[3,'totalAlias']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_48=true;
var x=['./packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_48_1()
var e0N=_mz(z,'a',['iconUrl',0,'listQuery',1,'show',1,'totalAlias',2],[],e,s,gg)
_(r,e0N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml'] = [$gwx3_XC_48, './packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml'] = $gwx3_XC_48( './packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.js";define("packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("u8LA",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{u8LA:function(e,t,r){r.r(t);var s=r("7/pW"),a=r("9mFz");Object(s.a)({data:{showShareFloating:!1,listQuery:{},totalAlias:[],iconUrl:"https://b.yzcdn.cn/goods_share/share-floating.png"},properties:{cloudConfig:{type:Object,observer:"handleSetIconUrl"}},attached(){Object(a.b)(this,["showShareFloating","listQuery","totalAlias"])},methods:{handleSetIconUrl(e){e&&e.icon&&this.setYZData({iconUrl:e.icon})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.js'});require("packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.js");$gwx3_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_49 || [];
function gz$gwx3_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canShowNavBar']])
Z([[7],[3,'navBarTitle']])
Z([[7],[3,'listQuery']])
Z([[7],[3,'shareFrom']])
Z([[7],[3,'showTab']])
Z([[7],[3,'totalAlias']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_49=true;
var x=['./packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_49_1()
var oBO=_mz(z,'a',['canShowNavBar',0,'groupTitle',1,'listQuery',1,'shareFrom',2,'show',3,'totalAlias',4],[],e,s,gg)
_(r,oBO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml'] = [$gwx3_XC_49, './packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml'] = $gwx3_XC_49( './packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.js";define("packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Oc+h",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"Oc+h":function(r,a,e){e.r(a);var s=e("7/pW"),t=e("9mFz");Object(s.a)({data:{showTab:!1,navBarTitle:"",canShowNavBar:!1,listQuery:{},totalAlias:[]},properties:{shareFrom:Number},observers:{},attached(){Object(t.b)(this,["showTab","navBarTitle","canShowNavBar","listQuery","totalAlias"])},methods:{}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.js'});require("packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.js");$gwx3_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_50 || [];
function gz$gwx3_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'shopBlockInfo']],[3,'buyerAddress']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'isRetailShelf']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'navigationbarConfigData']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'showServiceDue']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'showShopStatus']])
Z([[2,'&&'],[[6],[[7],[3,'shopBlockInfo']],[3,'showStoreSwitch']],[[7],[3,'stickyHeight']]])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'switchPageOptions']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_50=true;
var x=['./packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_50_1()
var oDO=_mz(z,'a',['buyerAddress',0,'isRetailShelf',1,'navigationbarConfigData',1,'showServiceDue',2,'showShopStatus',3,'showStoreSwitch',4,'switchPageOptions',5],[],e,s,gg)
_(r,oDO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml'] = [$gwx3_XC_50, './packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml'] = $gwx3_XC_50( './packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.js";define("packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("/GgF",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/GgF":function(e,s,t){t.r(s);var r=t("7/pW"),o=t("9mFz"),i=getApp();Object(r.a)({data:{shop:i.$store.state.shop,shopBlockInfo:{},stickyHeight:0},properties:{},observers:{},attached(){Object(o.b)(this,["shopBlockInfo","stickyHeight"])},methods:{}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.js'});require("packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.js");$gwx3_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_51 || [];
function gz$gwx3_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'c964a4'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-2']]]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b10-2'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-11']]]])
Z(z[5])
Z(z[6])
Z([3,'b10-11'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-9']]]])
Z(z[5])
Z(z[6])
Z([3,'b10-9'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-10']]]])
Z(z[5])
Z([1,false])
Z(z[6])
Z([3,'b10-10'])
Z(z[18])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-12']]]])
Z(z[5])
Z(z[6])
Z([3,'b10-12'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-0']]])
Z(z[5])
Z(z[6])
Z([3,'b10-0'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-15']]]])
Z(z[5])
Z(z[6])
Z([3,'b10-15'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b10-16']]]])
Z(z[5])
Z(z[6])
Z([3,'b10-16'])
Z(z[5])
Z([3,'van-toast'])
Z([1,true])
Z(z[5])
Z([3,'van-dialog'])
Z(z[40])
Z(z[5])
Z(z[39])
Z(z[5])
Z(z[42])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_51=true;
var x=['./packages/goods-list/tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_51_1()
var cFO=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var hGO=_n('view')
_rz(z,hGO,'style',2,e,s,gg)
var oHO=_n('view')
_rz(z,oHO,'class',3,e,s,gg)
var cIO=_v()
_(oHO,cIO)
if(_oz(z,4,e,s,gg)){cIO.wxVkey=1
var xQO=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(cIO,xQO)
}
var oJO=_v()
_(oHO,oJO)
if(_oz(z,8,e,s,gg)){oJO.wxVkey=1
var oRO=_mz(z,'d',['bind:_init',9,'nr',1,'rmId',2],[],e,s,gg)
_(oJO,oRO)
}
var lKO=_v()
_(oHO,lKO)
if(_oz(z,12,e,s,gg)){lKO.wxVkey=1
var fSO=_mz(z,'e',['bind:_init',13,'nr',1,'rmId',2],[],e,s,gg)
_(lKO,fSO)
}
var aLO=_v()
_(oHO,aLO)
if(_oz(z,16,e,s,gg)){aLO.wxVkey=1
var cTO=_mz(z,'f',['bind:_init',17,'needBindRelation',1,'nr',2,'rmId',3,'showGoodsDetail',4],[],e,s,gg)
_(aLO,cTO)
}
var tMO=_v()
_(oHO,tMO)
if(_oz(z,22,e,s,gg)){tMO.wxVkey=1
var hUO=_mz(z,'g',['bind:_init',23,'nr',1,'rmId',2],[],e,s,gg)
_(tMO,hUO)
}
var eNO=_v()
_(oHO,eNO)
if(_oz(z,26,e,s,gg)){eNO.wxVkey=1
var oVO=_mz(z,'h',['bind:_init',27,'nr',1,'rmId',2],[],e,s,gg)
_(eNO,oVO)
}
var bOO=_v()
_(oHO,bOO)
if(_oz(z,30,e,s,gg)){bOO.wxVkey=1
var cWO=_mz(z,'i',['bind:_init',31,'nr',1,'rmId',2],[],e,s,gg)
_(bOO,cWO)
}
var oPO=_v()
_(oHO,oPO)
if(_oz(z,34,e,s,gg)){oPO.wxVkey=1
var oXO=_mz(z,'j',['bind:_init',35,'nr',1,'rmId',2],[],e,s,gg)
_(oPO,oXO)
}
cIO.wxXCkey=1
cIO.wxXCkey=3
oJO.wxXCkey=1
oJO.wxXCkey=3
lKO.wxXCkey=1
lKO.wxXCkey=3
aLO.wxXCkey=1
aLO.wxXCkey=3
tMO.wxXCkey=1
tMO.wxXCkey=3
eNO.wxXCkey=1
eNO.wxXCkey=3
bOO.wxXCkey=1
bOO.wxXCkey=3
oPO.wxXCkey=1
oPO.wxXCkey=3
_(hGO,oHO)
var lYO=_mz(z,'k',['bind:_init',38,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(hGO,lYO)
var aZO=_mz(z,'l',['bind:_init',41,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(hGO,aZO)
var t1O=_mz(z,'b',['bind:_init',44,'id',1],[],e,s,gg)
_(hGO,t1O)
var e2O=_mz(z,'c',['bind:_init',46,'id',1],[],e,s,gg)
_(hGO,e2O)
_(cFO,hGO)
_(r,cFO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/index.wxml'] = [$gwx3_XC_51, './packages/goods-list/tag/index.wxml'];else __wxAppCode__['packages/goods-list/tag/index.wxml'] = $gwx3_XC_51( './packages/goods-list/tag/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/index.js";define("packages/goods-list/tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("kf4H",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{AiY9:function(e,a){},EYwr:function(e,a){},GZxp:function(e,a){},JIO9:function(e,a,t){t.d(a,"a",function(){return S});var i=t("+I+c"),n=t("Fcif"),o=t("9ZMt"),s=t("US/N"),r=t("hHpg"),l=t("xers"),c=t.n(l),d=t("w2Y9"),u=t.n(d),p=t("tuFO"),m=t.n(p),g=t("ONqW"),v=e=>{var{videoDynamicParams:a,linkTitle:t}=e;return Object(n.a)({},a,{image_url:null==e?void 0:e.imageUrl,link_title:t})},f=t("YeA1"),h=t("7WUL"),b=t("tmLU"),O=(t("4jn8"),t("2wjL")),j=t("R18q"),_=o.default.getApp();function y(e){var a=_.getKdtId();Object(b.c)({navigatePath:"retail-shelf",navigateCb:t=>{setTimeout(()=>{j.a.mark.start("retail_shelf_init_"+_.globalData.shelfParams.mode),j.a.mark.start("retail_shelf_config");var i="/"+e+"&prefetchKey="+t+"&prefetchKdtId="+a;o.default.$native.navigateTo({url:i})},150)},prefetchCb:()=>{var a,{mode:t,filter:i}=O.a.getAll(e)||{};return 0!==t||i?Promise.reject():(a={mode:t},Object(s.default)({path:"retail/h5/miniprogram/shelf-config/getFirstLevelConfigs",method:"POST",data:Object(n.a)({},a,{useSwitch:"v2",supportUnavailableGoods:2})}))}})}var k=(e,a)=>{o.default.$native.getSetting({success:t=>{var i=t.authSetting["scope.userLocation"];void 0===i||!0===i?o.default.$native.getLocation({type:"gcj02",fail:()=>{null!=a&&a.handleShowAuthDialog&&a.handleShowAuthDialog()},success:()=>{y(e)}}):!1===i&&y(e)}})},w=(e,a)=>{var{linkType:t,linkUrl:i}=e;[h.c.SELF,h.c.TAKEOUT,h.c.SaleToday,h.c.SaleAdvance].includes(t)?(_.globalData.shelfParams={mode:h.d[t]},k(h.e[t],a)):[h.c.SCAN_GO,h.c.FREE_GO].includes(t)?(j.a.mark.start("scan_order_decorate"),o.default.navigate({url:"/"+i})):[h.c.SHELF_GOODS,h.c.SHELF_GROUP].includes(t)?(e=>{var{linkId:a,linkType:t,alias:i,extraData:n={}}=e,o="shelf_goods"===t,s=((e,a,t)=>e&&a&&t?a.includes(1)&&t.includes(1)?0:1:0)(o,n[o?"groupSupportDeliveryType":"deliveryType"],o?n.goodSupportDeliveryType:[1,2,3]),r={mode:s};_.globalData.shelfParams={mode:s},"shelf_goods"===t&&Object.assign(r,{fromShared:1,sharedGoodsIdProp:a,sharedGoodsAliasProp:i}),k(u.a.add(h.f,r))})(e):t===h.c.WX_SCAN_CODE&&(_.logger&&_.logger.log({et:"custom",ei:"click_wx_scan_code",en:"点击扫一扫链接"}),wx.scanCode({success:e=>{e.path?(Object(r.a)({type:"success",message:"识别成功，正在跳转",duration:0}),wx.navigateTo({url:"/"+e.path,complete:()=>{r.a.clear()}})):r.a.fail("仅能扫此商家桌码/店铺码哦")},fail:()=>{r.a.error("识别失败")}}))},C=["type"],T=["/pages/home/dashboard/index","/pages/goods/cart/index","/pages/usercenter/dashboard/index","/pages-retail/usercenter/dashboard-v2/index"],x=e=>{e&&o.default.navigate({url:e})},S=function(e,a){void 0===a&&(a={});var{dmc:t}=Object(f.a)(),{type:l=""}=e,d="",p=!1,{alias:b,linkType:O="",linkId:j="",linkUrl:_="",linkTitle:y="",extraData:k={},query:S={},goodsAlias:L}=e,{kdtId:P,banner_id:A,imageUrl:I,goodsPreloadOpt:D,title:U}=a,G={kdt_id:P},M={};if(A&&(M.banner_id=A),"chat"===(l=O||l));else if("homepage"===l)t.switchTab("Home",Object(n.a)({},M,G)).catch(()=>{t.navigate("Home",Object(n.a)({},M,G))});else if("goods"===l&&b){var{image:$={}}=D||{};t.navigate("GoodsDetail",Object(n.a)({alias:b},S,M),{bizParams:{alias:b,image:{url:I||$.url,width:$.width,height:$.height},title:U}})}else if("feature"===l&&b)t.navigate("Feature",Object(n.a)({alias:b},M));else if("tag"===l){var q=b?{alias:b}:u.a.getAll(_);q.alias&&t.navigate("GoodsTag",Object(n.a)({alias:q.alias,title:y},M))}else if("cart"===l)t.switchTab("Cart",Object(n.a)({},M,G)).catch(()=>{t.navigate("Cart",Object(n.a)({},M,G))});else if("usercenter"===l)t.switchTab("Usercenter",Object(n.a)({},M,G)).catch(()=>{t.navigate("Usercenter",Object(n.a)({},M,G))});else if("shopnote"===l)t.switchTab("Shopnote",Object(n.a)({},M,G)).catch(()=>{t.navigate("Shopnote",Object(n.a)({},M,G))});else if("allgoods"===l)t.navigate("AllGoodsList",Object(n.a)({title:y},M));else if("coupon"===l)t.navigate("CouponDetail",Object(n.a)({id:e.link_id||e.linkId,type:7===(e.coupon_type||e.couponType)?"promocard":""},M));else if("point_card"===l)x("/packages/pointstore/goods-details/index?goods_id="+e.pointGoodsId+"&"+A+"="+A);else if("pointsstore"===l)t.navigate("PointGoodsList",Object(n.a)({},M,G));else if("seckill"===l)t.navigate("Seckill",Object(n.a)({alias:b},L?{goodsAlias:L}:{},M));else if("bargain"===l)t.navigate("GoodsDetail",Object(n.a)({alias:b,umpType:e.umpType||"",activityId:e.activityId},M));else if("paidcolumn"===l)t.navigate("PaidContentColumn",Object(n.a)({alias:b},M));else if("paidcontent"===l)t.navigate("PaidContentContent",Object(n.a)({alias:b},M));else if("mypaidcontent"===l)t.navigate("PaidContentList",Object(n.a)({},M,G));else if("paidlive"===l)t.navigate("PaidContentLive",Object(n.a)({alias:b},M));else if("allcourse"===l)t.navigate("EduGoodsList",Object(n.a)({},M,G));else if("course"===l||"educourse"===l||"allofflinecourse"===l||"eduappointment"===l||"course_group"===l||"course_category"===l||"edumoments"===l){var E=_.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5");t.navigate("EduWebview",Object(n.a)({targetUrl:E},M))}else if("link"===l){var{linkUrl:F}=e;F&&/mp.weixin.qq.com\/s/.test(F)&&t.navigate("CommonWebview",Object(n.a)({src:F},M))}else if("weapplink"===l&&"1"===k.linkType){"/"!==(d=k.myWeappLink)[0]&&(d="/"+d);var R=d.split("?")[0];if(T.indexOf(R)>-1&&(p=!0),0===(d=u.a.remove(d,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var W=u.a.getAll(d);if(W.weappSharePath){var N=decodeURIComponent(W.weappSharePath);N=u.a.remove(N,"shopAutoEnter"),W.weappSharePath=N,d=u.a.add("/pages/common/blank-page/index",W)}}if(!c()(a)&&!p){var{banner_id:H}=a;d=u.a.add(d,{banner_id:H})}o.default.navigate({url:d}).catch(()=>{wx.reLaunch({url:d})})}else if("weapplink"===l&&"2"===k.linkType)+k.useShortLink||+k.use_short_link?o.default.$native.navigateToMiniProgram({shortLink:k.shortLink||k.short_link}):o.default.$native.navigateToMiniProgram({appId:k.otherWeappAppid||k.other_weapp_appid,path:k.otherWeappLink||k.other_weapp_link});else if("calendar_checkin"===l)t.navigate("Checkin",Object(n.a)({},G,M));else if("zodiac"===l)t.navigate("LuckyLottery",Object(n.a)({alias:b},M));else if("shopnote_detail"===l)t.navigate("ShopnoteDetail",Object(n.a)({noteAlias:b},M));else if("mp_article"===l)t.navigate("MpArticle",Object(n.a)({noteAlias:b},M));else if("hotellist"===l||"recharge_center"===l||"point_coupon"===l||"room_typelist"===l||"combolist"===l)t.navigate("CommonWebview",Object(n.a)({src:_},M));else if("period_list"===l)t.navigate("PeriodBuyList",Object(n.a)({},G,M));else if("point_store"===l)t.navigate("PointGoodsList",Object(n.a)({},G,M));else if("groupon"===l||"collector_card"===l||"gift_card"===l)_&&o.default.navigate({url:_});else if("weapp_marketing_page"===l||"marketing_page"===l)t.navigate("MarketingPage",Object(n.a)({},G,M,{id:k.id||""}));else if("survey"===l||"guaguale"===l||"history"===l)x("");else if("video_number"===l){var K=o.default.$native.getStorageSync("channelsLiveInfo")||"";if(!K)return;var{feedId:Y,nonceId:B}=JSON.parse(K);o.default.$native.openChannelsLive&&o.default.$native.openChannelsLive({feedId:Y,nonceId:B,finderUserName:j})}else if("social_fans"===l){var{qrcode:X}=e,z=m()(u.a.add("/v3/message/live-qrcode/member",{kdtId:P,activitiesId:X}),"h5",P);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(z)})}else if("weapp_web_link"===l)x(u.a.add(_));else{if("red-package"===l)return o.default.$native.showRedPackage({url:_}),{};if("member_code"===l)o.default.$native.navigateTo({url:"/packages/member-code/index"});else if("vipcenter"===l)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/free/index"});else if("pay_vipcenter"===l)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/plus/index"});else if("shop_ranking_list"===l){var{tabType:Z}=e;if(Z){var J=m()(u.a.add("/wscshop/showcase/shop-ranking-list",{type:Z}),"h5",P);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(J)})}}else if("video_number_dynamic"===l){var{}=e,V=Object(i.a)(e.videoDynamicParams,C);(e=>{var a=v(e);Object(g.a)().log({et:"click",ei:"wxvideo_video_click",en:"视频号动态点击",params:a})})(e),o.default.$native.openChannelsActivity&&o.default.$native.openChannelsActivity(Object(n.a)({},V,{success:()=>{(e=>{var a=v(e);Object(g.a)().log({et:"custom",ei:"wxvideo_video_jump_success",en:"视频号动态跳转成功",params:a})})(e)},fail:a=>{((e,a)=>{var t=v(e);Object(g.a)().log({et:"custom",ei:"wxvideo_video_jump_fail",en:"视频号动态跳转失败",params:Object(n.a)({},t,{error_msg:null==a?void 0:a.errMsg})})})(e,a)}}))}else if("storelist"===l||"nearby_store_way"===l)o.default.$native.navigateTo({url:"/packages/shop/physical-store/index"});else if("goods_classify"===l)t.navigate("CommonWebview",Object(n.a)({src:_},M));else if(Object.values(h.c).includes(l)){var{context:Q}=a;w(e,Q)}else["booking_mall","express_mall"].includes(l)&&Object(s.default)({method:"GET",path:"wscdeco/decorate-api/getMallFeatureByType.json",data:{type:l}}).then(e=>{var{alias:a}=e;a?t.navigate("Feature",{alias:a}):Object(r.a)("未启用相关微页面")})}}},"K0L/":function(e,a){},LniI:function(e,a){},ML4D:function(e,a){},P1Ym:function(e,a){},RmQ0:function(e,a){},b1kB:function(e,a){},cqgp:function(e,a,t){var i=function(){return(i=Object.assign||function(e){for(var a,t=1,i=arguments.length;t<i;t++)for(var n in a=arguments[t])Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n]);return e}).apply(this,arguments)};a.a=function(e){var a=e.profitRange,t=void 0===a?[]:a,n=e.commissionSendType,o=void 0===n?0:n,s=e.customPointsName,r=void 0===s?"积分":s,l=e.commissionConfigDTO,c=t[0],d=t[1],u=function(e){var a=e.sendType,t=e.pointsName,i=e.config,n=e.maxCommission,o=e.minCommission,s=!!a;if(s&&i){var r=i.everyMoneyFen,l=void 0===r?0:r,c=i.points,d=void 0===c?0:c;n=parseInt(String(Math.floor(n/l)*d),10),o=parseInt(String(Math.floor(o/l)*d),10)}else n/=100,o/=100;return{maxCommissionStr:s?""+n+t:"¥"+n,minCommissionStr:s?""+o+t:"¥"+o,maxCommissionAmount:n,minCommissionAmount:o}}({sendType:o,pointsName:r,config:l,maxCommission:d=d||c,minCommission:c}),p=u.maxCommissionStr,m=u.minCommissionStr,g=u.maxCommissionAmount,v=g!==u.minCommissionAmount,f={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+m+" - "+p,commissionRange:t,maxCommission:g,unit:r,maxCommissionStr:g>0?p:"",isMultiCommission:v};return i(i({},f),{compatibleCommissionText:v?f.commissionRangeText:f.commissionText,compatibleCommission:v?m+" - "+p:p})}},cxMM:function(e,a){},gKWa:function(e,a){},gc3r:function(e,a,t){t.d(a,"b",function(){return u}),t.d(a,"a",function(){return p});var i=t("Fcif"),n=t("jA1y"),o=t("vgcL"),s=t("2wjL"),r=t("u8kV"),l=t("rDSc"),c=t("8B9M"),d=function(e,a){e||!1!==a.isNeedShareMore&&this.setYZData({salesman:a})},u=e=>{var a=Object(l.a)(Object(i.a)({},e,{path:e.url}),"url");return Object(n.c)(a)},p=function(e){var{scene:a,sst:t,gst:n,getSalesmanData:l=d,query:p}=e,m=Object(c.a)()||{},g=m.getToken()||{},{route:v="",options:f={}}=Object(r.d)(),h=p||f,b=s.a.add(v,h),O={gst:n=n||Object(o.e)(a),sst:t,sourceUrl:b},{yzUserId:j}=g;Object(o.f)({url:b,logParams:m.logger.getLogParams&&m.logger.getLogParams(),userId:j,request:u}),Object(o.a)(Object(i.a)({},O)),Object(o.b)({},l.bind(this))}},iNgw:function(e,a){},jHjV:function(e,a,t){function i(e,a,t){for(var i=a.split("."),n=e,o=0;o<i.length-1;o++){var s=i[o];Object.prototype.hasOwnProperty.call(n,s)&&"object"==typeof n[s]||(n[s]={}),n=n[s]}n[i[i.length-1]]=t}t.d(a,"a",function(){return i})},kf4H:function(e,a,t){t.r(a);t("L2rW"),t("E69o")},n0bX:function(e,a){},vXaX:function(e,a){},ygrD:function(e,a,t){t.d(a,"a",function(){return o});var i=t("K0L/"),n=t.n(i);class o{constructor(e){this.ctx=e.ctx,this.initCloudData()}initCloudData(){}}o.widgets={Main:n()}}}));
},{isPage:true,isComponent:true,currentFile:'packages/goods-list/tag/index.js'});require("packages/goods-list/tag/index.js");