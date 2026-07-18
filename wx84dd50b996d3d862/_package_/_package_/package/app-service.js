var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['package/component/comment-input-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/introduce-four/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/introduce-three/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/recommend-item/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/reply/reply.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/slide-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/topic-list-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/topic-reply-list-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/topic/card/index.json'] = {"component":true,"usingComponents":{"gift-box":"../gift/index","images-box":"../images/index","video-box":"../video/index","vote-box":"../vote/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/topic/gift/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/topic/images/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/topic/video/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/component/topic/vote/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/caichejia/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"成都车展猜车价","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/chezhan/article/list.json'] = {"navigationBarTitleText":"车展新闻","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/chezhan/image/list.json'] = {"navigationBarTitleText":"新车图库","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/chezhan/live/list.json'] = {"navigationBarTitleText":"火爆直播","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/chezhan/video/list.json'] = {"navigationBarTitleText":"实拍视频","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/diaocha/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"匹配一下你的口味","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/ershou/detail.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/h5/chexian.json'] = {"navigationBarTitleText":"低价保险","navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/h5/fuli/index.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/h5/icssales.json'] = {"navigationBarTitleText":"金牌顾问","navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/h5/index/index.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/h5/miaosha/index.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/h5/tiantianpai/index.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/h5/yiju/index.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/hot-topic/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/select-area/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择位置","usingComponents":{"page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/select-topic/index.json'] = {"navigationBarTitleText":"选择话题","navigationStyle":"default","usingComponents":{"page-empty":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/topic-aggregation/index.json'] = {"usingComponents":{"topic-item":"/package/component/topic-list-card/index","article-author":"/component/article-author/index","app-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"},"enablePullDownRefresh":true};
		__wxAppCode__['package/pages/topic-detail/index.json'] = {"usingComponents":{"comment-input-box":"/package/component/comment-input-box/index","article-author":"/component/article-author/index","app-tab-list":"/component/app-tab-list/index","reply-item":"/package/component/topic-reply-list-card/index","list-empty":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/topic-publish/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/topic-reply/index.json'] = {"usingComponents":{"reply-item":"/package/component/topic-reply-list-card/index","reply":"/package/component/reply/reply","comment-input-box":"/package/component/comment-input-box/index","list-empty":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/topic/index.json'] = {"enablePullDownRefresh":true,"usingComponents":{"topicCard":"../../component/topic/card/index","list-loading":"/component/common/list-loading/index","list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/pages/topic/topic.json'] = {"usingComponents":{"gift-box":"../../component/topic/gift/index","images-box":"../../component/topic/images/index","video-box":"../../component/topic/video/index","vote-box":"../../component/topic/vote/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/c1-result/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"服务申请成功","usingComponents":{"recommend-item":"../../component/recommend-item/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/chexian/index.json'] = {"usingComponents":{"app-loading":"/component/common/page-loading/index","keyboard":"/component/keyboard/index","safe-icon":"/component/app-inquiry-safe-icon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/chexian/result/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"低价车险","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/old-for-new/index.json'] = {"usingComponents":{"introduce-four":"../../component/introduce-four/index","interactive-forward":"/component/interactive/common/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/old-for-new/replacement-report/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sellcar/components/content-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sellcar/components/img-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sellcar/components/market-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sellcar/components/qa-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sellcar/components/swiper-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sellcar/index.json'] = {"usingComponents":{"content-list":"./components/content-list/index","swiper-box":"./components/swiper-box/index","market-box":"./components/market-box/index","interactive-forward":"/component/interactive/common/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sellcar/sellcar-success/index.json'] = {"usingComponents":{"img-list":"../components/img-list/index","qa-list":"../components/qa-list/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sway/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/sway/result/index.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/valuation/index.json'] = {"usingComponents":{"introduce":"../../component/introduce-three/index","interactive-forward":"/component/interactive/common/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['package/tools/valuation/valuation-success/index.json'] = {"usingComponents":{"slideCard":"/package/component/slide-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./package/pages/chezhan/article/list.wxml"]=["./package/pages/chezhan/tmpl.wxml",];__WXML_DEP__["./package/pages/chezhan/image/list.wxml"]=["./package/pages/chezhan/tmpl.wxml",];__WXML_DEP__["./package/pages/chezhan/live/list.wxml"]=["./package/pages/chezhan/tmpl.wxml",];__WXML_DEP__["./package/pages/chezhan/video/list.wxml"]=["./package/pages/chezhan/tmpl.wxml",];__WXML_DEP__["./package/pages/topic/index.wxml"]=["./tmpl/loading/index.wxml",];__WXML_DEP__["./package/pages/topic/topic.wxml"]=["./tmpl/loading/index.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5 || [];
function gz$gwx5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_1)return __WXML_GLOBAL__.ops_cached.$gwx5_1
__WXML_GLOBAL__.ops_cached.$gwx5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tmpl_0'])
Z([3,'tmpl_1'])
Z([3,'tmpl_2'])
Z([3,'tmpl_3'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'typeShow']]],[[2,'!'],[[7],[3,'bufferShow']]]],[[2,'==='],[[7],[3,'index']],[[7],[3,'selectIndex']]]])
Z([3,'tmpl_5'])
Z([3,'tmpl_6'])
Z([3,'tmpl_7'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_1
}
__WXML_GLOBAL__.ops_set.$gwx5=z;
__WXML_GLOBAL__.ops_init.$gwx5=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./package/pages/chezhan/tmpl.wxml'];d_[x[0]]={}
d_[x[0]]["tmpl_0"]=function(e,s,r,gg){
var z=gz$gwx5_1()
var b=x[0]+':tmpl_0'
r.wxVkey=b
gg.f=$gdc(f_["./package/pages/chezhan/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1"]=function(e,s,r,gg){
var z=gz$gwx5_1()
var b=x[0]+':tmpl_1'
r.wxVkey=b
gg.f=$gdc(f_["./package/pages/chezhan/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2"]=function(e,s,r,gg){
var z=gz$gwx5_1()
var b=x[0]+':tmpl_2'
r.wxVkey=b
gg.f=$gdc(f_["./package/pages/chezhan/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3"]=function(e,s,r,gg){
var z=gz$gwx5_1()
var b=x[0]+':tmpl_3'
r.wxVkey=b
gg.f=$gdc(f_["./package/pages/chezhan/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,4,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5"]=function(e,s,r,gg){
var z=gz$gwx5_1()
var b=x[0]+':tmpl_5'
r.wxVkey=b
gg.f=$gdc(f_["./package/pages/chezhan/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6"]=function(e,s,r,gg){
var z=gz$gwx5_1()
var b=x[0]+':tmpl_6'
r.wxVkey=b
gg.f=$gdc(f_["./package/pages/chezhan/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7"]=function(e,s,r,gg){
var z=gz$gwx5_1()
var b=x[0]+':tmpl_7'
r.wxVkey=b
gg.f=$gdc(f_["./package/pages/chezhan/tmpl.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/tmpl.wxml'] = [$gwx5, './package/pages/chezhan/tmpl.wxml'];else __wxAppCode__['package/pages/chezhan/tmpl.wxml'] = $gwx5( './package/pages/chezhan/tmpl.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/pages/topic-detail/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={tabs:[{key:"all",value:"全部回复"},{key:"only",value:"只看楼主"}]};
},{isPage:false,isComponent:false,currentFile:'package/pages/topic-detail/data.js'});$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./package/component/comment-input-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/comment-input-box/index.wxml'] = [$gwx5_XC_0, './package/component/comment-input-box/index.wxml'];else __wxAppCode__['package/component/comment-input-box/index.wxml'] = $gwx5_XC_0( './package/component/comment-input-box/index.wxml' );
	;__wxRoute = "package/component/comment-input-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/comment-input-box/index.js";define("package/component/comment-input-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="",e="";Component({properties:{},data:{renderShow:!1,contentShow:!1,focusStatusBottom:0,contentText:""},methods:{showClick:function(){var e=this;t&&clearTimeout(t),t=setTimeout((function(){clearTimeout(t),e.setData({renderShow:!0,contentText:""},(function(){var t=setTimeout((function(){e.setData({contentShow:!0}),clearTimeout(t)}),100)}))}),300)},hideClick:function(t){var e=this;this.manualHideKeyboard(),this.setData({contentShow:!1},(function(){var t=setTimeout((function(){e.setData({renderShow:!1}),clearTimeout(t)}),200)}))},focusClick:function(t){e&&clearTimeout(e),t.detail&&t.detail.height&&(console.log(t.detail.height),this.setData({focusStatusBottom:t.detail.height}))},blurClick:function(t){var o=this;e&&clearTimeout(e),e=setTimeout((function(){o.setData({focusStatusBottom:0}),clearTimeout(e)}),1e3)},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},submitClick:function(t){this.triggerEvent("submit",t.detail.value.content)}}});
},{isPage:false,isComponent:true,currentFile:'package/component/comment-input-box/index.js'});require("package/component/comment-input-box/index.js");$gwx5_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_1 || [];
function gz$gwx5_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_1=true;
var x=['./package/component/introduce-four/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/introduce-four/index.wxml'] = [$gwx5_XC_1, './package/component/introduce-four/index.wxml'];else __wxAppCode__['package/component/introduce-four/index.wxml'] = $gwx5_XC_1( './package/component/introduce-four/index.wxml' );
	;__wxRoute = "package/component/introduce-four/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/introduce-four/index.js";define("package/component/introduce-four/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isSwitch:{type:Boolean,value:!1},introduceType:{type:String,value:""}},data:{currentIndex:0,sellcarIntroduce:[{imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_order_icon.png?v=1",text:"登记信息"},{imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_telthone_icon.png",text:"客服致电"},{imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_testing_icon.png",text:"免费检测"},{imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/exchange_icon.png",text:"交易过户"}],oldfornewIntroduce:[{imgUrl:"http://www3.autoimg.cn/lightapp/g27/M03/E1/EC/autohomecar__ChsEfF8YDGSAeeYRAAABYwAl3bM082.png",activeimg:"http://www3.autoimg.cn/lightapp/g3/M09/07/A5/autohomecar__ChwFlV8YDGSASTK3AAABa4JAx-Y315.png",text:"提交申请"},{imgUrl:"http://www3.autoimg.cn/lightapp/g3/M00/07/A5/autohomecar__ChwFlV8YDGSAJf1lAAACDrbFDcY813.png",activeimg:"http://www3.autoimg.cn/lightapp/g3/M0A/E8/59/autohomecar__ChsEm18YDGSAXKMjAAACIH5iCuo568.png",text:"客户回访"},{imgUrl:"http://www3.autoimg.cn/lightapp/g3/M09/E8/59/autohomecar__ChsEm18YDGSALrMdAAACYTMRlVU020.png",activeimg:"http://www3.autoimg.cn/lightapp/g30/M07/1C/65/autohomecar__ChwFlF8YDGSAdTK9AAACnLpNOok344.png",text:"免费检测"},{imgUrl:"http://www3.autoimg.cn/lightapp/g30/M06/E1/CD/autohomecar__ChsEf18YDGSAX33wAAABbBNCfKE883.png",activeimg:"http://www3.autoimg.cn/lightapp/g3/M03/FB/5E/autohomecar__ChsEkV8YDGSAPBVMAAABZV-KY3E391.png",text:"补价购车"}]},lifetimes:{attached:function(){this.data.isSwitch||this.setData({currentIndex:-1})}},methods:{handleClick:function(t){var i=t.currentTarget.dataset.index;this.data.isSwitch&&(this.setData({currentIndex:i}),this.triggerEvent("switchTap",i))}}});
},{isPage:false,isComponent:true,currentFile:'package/component/introduce-four/index.js'});require("package/component/introduce-four/index.js");$gwx5_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_2 || [];
function gz$gwx5_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_2=true;
var x=['./package/component/introduce-three/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/introduce-three/index.wxml'] = [$gwx5_XC_2, './package/component/introduce-three/index.wxml'];else __wxAppCode__['package/component/introduce-three/index.wxml'] = $gwx5_XC_2( './package/component/introduce-three/index.wxml' );
	;__wxRoute = "package/component/introduce-three/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/introduce-three/index.js";define("package/component/introduce-three/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{introduceType:{type:String,value:"sellcar"}},data:{sellcarIntroduce:[{title:"多渠道",firstText:"多个合作商家",secondText:"为您服务",imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_submit_icon.png"},{title:"零费用",firstText:"从登记信息到成交",secondText:"全程0费用",imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_cost_icon.png"},{title:"成交快",firstText:"高效检测上拍",secondText:"快至一天出售",imgUrl:"https://s.autoimg.cn/quickapp/image/miniprogram/tools/sellcar_lightning_icon.png"}],valuationIntroduce:[{title:"一键提交",firstText:"快速填写",secondText:"一键生成",imgUrl:"http://www3.autoimg.cn/lightapp/g3/M03/A5/60/autohomecar__ChsEm18NZp2AC8i5AAAEV9cgt4U796.png"},{title:"领费用",firstText:"免费估价",secondText:"精准报价",imgUrl:"http://www3.autoimg.cn/lightapp/g1/M0A/B7/0A/autohomecar__ChsEj18NZp2AE1iuAAAD0clMfEw187.png"},{title:"精准估算",firstText:"汽车之家",secondText:"大数据估算",imgUrl:"http://www3.autoimg.cn/lightapp/g3/M02/C4/98/autohomecar__ChwFlV8NZp2ARwGUAAAFaNtVLAg280.png"}]},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/component/introduce-three/index.js'});require("package/component/introduce-three/index.js");$gwx5_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_3 || [];
function gz$gwx5_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_3=true;
var x=['./package/component/recommend-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/recommend-item/index.wxml'] = [$gwx5_XC_3, './package/component/recommend-item/index.wxml'];else __wxAppCode__['package/component/recommend-item/index.wxml'] = $gwx5_XC_3( './package/component/recommend-item/index.wxml' );
	;__wxRoute = "package/component/recommend-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/recommend-item/index.js";define("package/component/recommend-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{item:{type:Object,value:{}}},data:{},methods:{cardTap:function(e){var a=e.currentTarget.dataset.id;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(a)})}}});
},{isPage:false,isComponent:true,currentFile:'package/component/recommend-item/index.js'});require("package/component/recommend-item/index.js");$gwx5_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_4 || [];
function gz$gwx5_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_4=true;
var x=['./package/component/reply/reply.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/reply/reply.wxml'] = [$gwx5_XC_4, './package/component/reply/reply.wxml'];else __wxAppCode__['package/component/reply/reply.wxml'] = $gwx5_XC_4( './package/component/reply/reply.wxml' );
	;__wxRoute = "package/component/reply/reply";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/reply/reply.js";define("package/component/reply/reply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/club/web-client.js"),e=require("../../../requests/request.js"),a=require("../../../service/user.js"),i=require("../../../utils/club/dialog.js"),s=getApp(),o=!1,n=null;function r(o,n,r){var d="";if(n&&n.length>0)for(var c=0;c<n.length;c++){var u=n[c];d+=u.url+","+u.width+","+u.height,c<n.length-1&&(d+="|")}var g=a.getUser();if(0==o.data.objectType)t.pPost("/v1/api/club/reply/addreply",{content:r.content,topicid:o.data.objectId,targetreplyid:o.data.replyId||0,imgs:d,bbsid:o.data.bbsId},(function(t){i.hide(),t&&0==t.returncode?(s.globalData.replyCallback=t.result,console.log(t.result),wx.showToast({title:"发布成功",icon:"success",duration:2e3}),o.reloadreply(t),o.close()):t&&t.message?wx.showToast({title:t.message,icon:"none",duration:2e3}):wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3}),o.setData({submitting:!1})}),(function(){o.setData({submitting:!1}),i.hide(),wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3})}));else if(28==o.data.objectType||27==o.data.objectType)console.log(g),e.postLiveComments({data:{appid:o.data.objectType,txtcontent:r.content,objid:o.data.objectId,TargetReplyId:o.data.replyId||0,phonetype:s.globalData.autohomeua,authorization:g.session,auth:g.session,encoding:"utf-8",datatype:"json"}}).then((function(t){i.hide(),t&&0==t.returncode?(wx.showToast({title:"发布成功",icon:"success",duration:2e3}),o.reloadreply(t),o.close()):t&&t.message?wx.showToast({title:t.message,icon:"none",duration:2e3}):wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3}),o.setData({submitting:!1})})).catch((function(t){o.setData({submitting:!1}),i.hide(),wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3})}));else if(27==o.data.appid){if(!l())return wx.showToast({title:"两次发言间隔不能小于10秒！",icon:"none",duration:2e3}),void o.setData({submitting:!1});e.AddHtReply({data:{replyContent:r.content,postId:o.data.objectId,parentId:o.data.replyId||0,appid:o.data.appid,uc_ticket:g.session}}).then((function(t){if(i.hide(),t&&0==t.returncode){wx.showToast({title:"发布成功",icon:"success",duration:2e3});try{wx.setStorageSync("CommentTime",(new Date).getTime())}catch(t){}o.reloadreply(t),o.close()}else t&&t.message?wx.showToast({title:t.message,icon:"none",duration:2e3}):wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3});o.setData({submitting:!1})})).catch((function(t){o.setData({submitting:!1}),i.hide(),wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3})}))}else{if(!l())return wx.showToast({title:"两次发言间隔不能小于10秒！",icon:"none",duration:2e3}),void o.setData({submitting:!1});4==o.data.chejiahaotype&&o.setData({appid:21}),e.replyCommentsCreate({data:{platform:getApp().globalData.isIos?2:3,txtcontent:r.content,objid:o.data.objectId,targetreplyid:o.data.replyId||0,appid:o.data.appid,userId:g.userid}}).then((function(t){if(console.log(t),i.hide(),t&&0==t.returncode){wx.showToast({title:"发布成功",icon:"success",duration:2e3});try{wx.setStorageSync("CommentTime",(new Date).getTime())}catch(t){}o.reloadreply(t),o.close()}else t&&t.message?wx.showToast({title:t.message,icon:"none",duration:2e3}):wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3});o.setData({submitting:!1})})).catch((function(t){o.setData({submitting:!1}),i.hide(),wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3})}))}}function l(){var t=!0;try{var e=wx.getStorageSync("CommentTime");if(e)(new Date).getTime()-e<1e4&&(t=!1)}catch(t){}return t}Component({properties:{cursorspacing:{type:Number,value:120},objectType:{type:String,value:"0"},bbsId:{type:String,value:"0"},replyId:{type:String,value:"0"},replyContent:{type:String,value:""},title:{type:String,value:""},objectId:{type:String,value:"0"},rMemberName:{type:String,value:""},appid:{type:String,value:"1"},chejiahaotype:{type:String,value:"0"},rPlaceholder:{type:String,value:"说点什么吧..."},focus:{type:Boolean}},data:{title:"",replyContent:"",replyId:0,objectId:0,bbsId:0,imageList:[],objectType:0,submitting:!1,disableSubmit:!0,text:"",rPlaceholder:"说点什么吧...",showErrorTip:!1,errorTip:"",rMemberName:"",txtcontent:"",appid:1,chejiahaotype:0},methods:{close:function(t){this.triggerEvent("closereply")},reloadreply:function(t){this.triggerEvent("reloadreply",t)},inputtext:function(t){var e=t.detail.value,a=e&&e.replace(/^\s+|\s+$/g,"").length>0||this.data.imageList.length>0;this.setData({disableSubmit:!a,text:e})},deleteImage:function(t){o=!0;var e=this;wx.showModal({title:"提示",content:"您确定删除该图片吗？",success:function(a){if(a.confirm){var i=t.target.dataset.src,s=[];e.data.imageList.forEach((function(t){t!=i&&s.push(t)})),e.setData({imageList:s});var o=e.data.text,n=o&&o.replace(/^\s+|\s+$/g,"").length>0||e.data.imageList.length>0;e.setData({disableSubmit:!n})}},complete:function(){o=!1}})},previewImage:function(t){if(!o){var e=t.target.dataset.src;wx.previewImage({current:e,urls:this.data.imageList})}},bindsubmit:function(t){this.data.disableSubmit||this.data.submitting||this.setData({focus:!1})},submit:function(e){var s=this,o=e.detail.value,n=(s.data.imageList,a.getUser());this.data.disableSubmit||this.data.submitting||(e.detail.value.content||0!=this.data.imageList.length)&&(this.setData({submitting:!0}),i.loading("发布中..."),s.data.imageList.length>0?t.uploadImg(this.data.imageList.slice(0),n.userid,(function(t){r(s,t.reverse(),o)})):r(s,[],o))},submit2:function(e){var s=this,o={content:e.detail.value},n=(s.data.imageList,a.getUser());this.data.disableSubmit||this.data.submitting||(e.detail.value||0!=this.data.imageList.length)&&(this.setData({submitting:!0}),i.loading("发布中..."),s.data.imageList.length>0?t.uploadImg(this.data.imageList.slice(0),n.userid,(function(t){r(s,t.reverse(),o)})):r(s,[],o))},lineChange:function(t){console.log(t);var e=t.detail.lineCount,a=parseInt(this.data.cursorspacing)-40*(e-1);a=a>=0?a:0,console.log(a),this.setData({cursorspacing:a})},showErrorTip:function(t){var e=this;e.setData({showErrorTip:!0,errorTip:t}),n&&clearTimeout(n),n=setTimeout(function(){e.setData({showErrorTip:!1,errorTip:""})}.bind(e),3e3)}}});
},{isPage:false,isComponent:true,currentFile:'package/component/reply/reply.js'});require("package/component/reply/reply.js");$gwx5_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_5 || [];
function gz$gwx5_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChage'])
Z([3,'swiper'])
Z([[7],[3,'current']])
Z([3,'202rpx'])
Z(z[3])
Z([[7],[3,'priceList']])
Z([3,'*this'])
Z([[2,'!=='],[[7],[3,'item']],[1,'暂无报价']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_5=true;
var x=['./package/component/slide-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_5_1()
var oH=_mz(z,'swiper',['bindchange',0,'class',1,'current',1,'nextMargin',2,'previousMargin',3],[],e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
if(_oz(z,7,aL,lK,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
return tM
}
cI.wxXCkey=2
_2z(z,5,oJ,e,s,gg,cI,'item','index','*this')
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/slide-card/index.wxml'] = [$gwx5_XC_5, './package/component/slide-card/index.wxml'];else __wxAppCode__['package/component/slide-card/index.wxml'] = $gwx5_XC_5( './package/component/slide-card/index.wxml' );
	;__wxRoute = "package/component/slide-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/slide-card/index.js";define("package/component/slide-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{priceList:{type:Array,value:[]}},data:{current:1,currentIndex:1},methods:{handleChage:function(e){console.log(e.detail.current);var t=e.detail.current;this.setData({currentIndex:t})}}});
},{isPage:false,isComponent:true,currentFile:'package/component/slide-card/index.js'});require("package/component/slide-card/index.js");$gwx5_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_6 || [];
function gz$gwx5_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'itemTap'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'topicName']],[[2,'!'],[[7],[3,'hideTopicName']]]])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'imgs']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_6=true;
var x=['./package/component/topic-list-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_6_1()
var xQ=_n('view')
_rz(z,xQ,'catchtap',0,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,1,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,2,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(r,xQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic-list-card/index.wxml'] = [$gwx5_XC_6, './package/component/topic-list-card/index.wxml'];else __wxAppCode__['package/component/topic-list-card/index.wxml'] = $gwx5_XC_6( './package/component/topic-list-card/index.wxml' );
	;__wxRoute = "package/component/topic-list-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic-list-card/index.js";define("package/component/topic-list-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t;(t=require("../../../utils/debounce"))&&t.__esModule;Component({properties:{item:{type:Object},hideTopicName:Boolean,index:Number,itemEvent:String,zanEvent:String,replyEvent:String,imgEvent:String},data:{showPoster:!1,shareSheetShow:!1,shareData:""},pageLifetimes:{show:function(){this.setData({showPoster:!1})}},methods:{imageError:function(t){console.error(t)},itemImgTap:function(t){var e=t.currentTarget.dataset,a=e.index,i=e.imgs;i=i.map((function(t){return t.imgUrl})),wx.previewImage({current:i[a],urls:i}),this.data.imgEvent&&getApp().ah_stat().Event.stat("evt","click",this.data.imgEvent)},itemTap:function(){this.data.itemEvent&&getApp().ah_stat().Event.stat("evt","click",this.data.itemEvent),wx.navigateTo({url:"/package/pages/topic-detail/index?id=".concat(this.data.item.id)})},addLike:function(){var t=this.data,e=t.item,a=e.id,i=e.type,n=(t.item,{objectid:a,bizType:i,index:t.index});this.triggerEvent("addLike",n),this.data.zanEvent&&getApp().ah_stat().Event.stat("evt","click",this.data.zanEvent)},replyTap:function(){var t=this.data.item.id;wx.navigateTo({url:"/package/pages/topic-reply/index?id=".concat(t)}),this.data.replyEvent&&getApp().ah_stat().Event.stat("evt","click",this.data.replyEvent)},topicTap:function(t){var e=t.currentTarget.dataset,a=e.item.topicId;e.item;this.data.hideTopicName||wx.navigateTo({url:"/package/pages/topic-aggregation/index?id=".concat(a)})}}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic-list-card/index.js'});require("package/component/topic-list-card/index.js");$gwx5_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_7 || [];
function gz$gwx5_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'item']],[3,'quote']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_7=true;
var x=['./package/component/topic-reply-list-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic-reply-list-card/index.wxml'] = [$gwx5_XC_7, './package/component/topic-reply-list-card/index.wxml'];else __wxAppCode__['package/component/topic-reply-list-card/index.wxml'] = $gwx5_XC_7( './package/component/topic-reply-list-card/index.wxml' );
	;__wxRoute = "package/component/topic-reply-list-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic-reply-list-card/index.js";define("package/component/topic-reply-list-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../requests/request"))&&e.__esModule?e:{default:e};var a=require("../../../service/user.js");Component({properties:{item:Object,type:Number,index:Number,adventureId:Number},data:{},methods:{replyAddLike:function(e){var d=this;console.log(e);var r=e.currentTarget.dataset,i=r.id,s=r.liked,p=a.getUser();p?"38"==this.data.type?t.default.addAdventureReplyPraise({data:{_appid:"app",uc_ticket:p.session,currentMemberId:p.userid,replyId:i,deviceId:getApp().globalData.openid,sessionId:p.session,autohomeua:getApp().globalData.autohomeua,adventureId:this.data.adventureId,replyMemberId:p.userid,appid:this.data.type,pm:0,v:0,app:0}}).then((function(e){d.triggerEvent("likeReply",{replyId:i,index:d.data.index,state:s})})):t.default.replyAddUpcomment({data:{replyId:i,userId:p.userid,appid:this.data.type}}).then((function(e){d.triggerEvent("likeReply",{replyId:i,index:d.data.index,state:s})})):a.authorizelogin()},replyClick:function(e){var t=this.data.item;this.triggerEvent("reply",{replyId:t.replyId,userId:t.userId})},clickAvatar:function(){var e=this.data.item.userId;wx.navigateTo({url:"/tool-package/pages/editor/index?$userid=0&memberid=".concat(e,"&identitytype=0")})}}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic-reply-list-card/index.js'});require("package/component/topic-reply-list-card/index.js");$gwx5_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_8 || [];
function gz$gwx5_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickTopic'])
Z([[6],[[7],[3,'itemdata']],[3,'id']])
Z([[7],[3,'itemdata']])
Z([3,'list-item'])
Z([[6],[[7],[3,'itemdata']],[3,'isTop']])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'contentType']],[1,10]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'contentType']],[1,1]],[[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'images']]])
Z(z[0])
Z(z[1])
Z(z[2])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'images']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'contentType']],[1,2]],[[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'video']]])
Z(z[0])
Z(z[1])
Z(z[2])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'video']])
Z([3,'small'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'itemdata']],[3,'contentType']],[1,7]],[[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'mediaInfo']]])
Z(z[0])
Z(z[1])
Z(z[2])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'mediaInfo']])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'postType']],[1,1]])
Z(z[0])
Z([3,'item-box share-box'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'id']])
Z([[6],[[7],[3,'itemdata']],[3,'originPostInfo']])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'contentType']],[1,1]],[[6],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'_postContent']],[3,'images']]])
Z(z[0])
Z(z[25])
Z(z[26])
Z([[6],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'_postContent']],[3,'images']])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'contentType']],[1,2]],[[6],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'_postContent']],[3,'video']]])
Z(z[0])
Z(z[25])
Z(z[26])
Z([[6],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'_postContent']],[3,'video']])
Z(z[16])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'contentType']],[1,7]],[[6],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'_postContent']],[3,'mediaInfo']]])
Z(z[0])
Z(z[25])
Z(z[26])
Z([[6],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'_postContent']],[3,'mediaInfo']])
Z([[6],[[6],[[6],[[7],[3,'itemdata']],[3,'originPostInfo']],[3,'_postContent']],[3,'multiVoteInfo']])
Z(z[0])
Z(z[25])
Z(z[26])
Z(z[43])
Z(z[3])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'multiVoteInfo']])
Z(z[0])
Z(z[1])
Z(z[2])
Z(z[49])
Z([[2,'&&'],[[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'topicInfos']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'topicInfos']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'itemdata']],[3,'topicInfos']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'_postContent']],[3,'carSeriesTag']])
Z([3,'item-box bottom-box'])
Z(z[5])
Z([[6],[[7],[3,'itemdata']],[3,'lbsLandmark']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_8=true;
var x=['./package/component/topic/card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var cW=_mz(z,'view',['bindtap',0,'data-id',1,'data-obj',1],[],e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',3,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,4,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,5,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(lY,e2)
if(_oz(z,6,e,s,gg)){e2.wxVkey=1
var x5=_mz(z,'images-box',['catch:click',7,'data-id',1,'data-obj',2,'images',3],[],e,s,gg)
_(e2,x5)
}
var b3=_v()
_(lY,b3)
if(_oz(z,11,e,s,gg)){b3.wxVkey=1
var o6=_mz(z,'video-box',['catch:click',12,'data-id',1,'data-obj',2,'video',3,'videotype',4],[],e,s,gg)
_(b3,o6)
}
var o4=_v()
_(lY,o4)
if(_oz(z,17,e,s,gg)){o4.wxVkey=1
var f7=_mz(z,'video-box',['catch:click',18,'data-id',1,'data-obj',2,'video',3],[],e,s,gg)
_(o4,f7)
}
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
_(cW,lY)
var oX=_v()
_(cW,oX)
if(_oz(z,22,e,s,gg)){oX.wxVkey=1
var c8=_mz(z,'view',['catchtap',23,'class',1,'data-id',2,'data-obj',3],[],e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,27,e,s,gg)){h9.wxVkey=1
var lCB=_mz(z,'images-box',['catch:click',28,'data-id',1,'data-obj',2,'images',3],[],e,s,gg)
_(h9,lCB)
}
var o0=_v()
_(c8,o0)
if(_oz(z,32,e,s,gg)){o0.wxVkey=1
var aDB=_mz(z,'video-box',['catch:click',33,'data-id',1,'data-obj',2,'video',3,'videotype',4],[],e,s,gg)
_(o0,aDB)
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,38,e,s,gg)){cAB.wxVkey=1
var tEB=_mz(z,'video-box',['catch:click',39,'data-id',1,'data-obj',2,'video',3],[],e,s,gg)
_(cAB,tEB)
}
var oBB=_v()
_(c8,oBB)
if(_oz(z,43,e,s,gg)){oBB.wxVkey=1
var eFB=_mz(z,'vote-box',['catch:click',44,'data-id',1,'data-obj',2,'votedata',3],[],e,s,gg)
_(oBB,eFB)
}
h9.wxXCkey=1
h9.wxXCkey=3
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
cAB.wxXCkey=3
oBB.wxXCkey=1
oBB.wxXCkey=3
_(oX,c8)
}
var bGB=_n('view')
_rz(z,bGB,'class',48,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,49,e,s,gg)){oHB.wxVkey=1
var fKB=_mz(z,'vote-box',['catch:click',50,'data-id',1,'data-obj',2,'votedata',3],[],e,s,gg)
_(oHB,fKB)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,54,e,s,gg)){xIB.wxVkey=1
var cLB=_v()
_(xIB,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_v()
_(oPB,aRB)
if(_oz(z,57,cOB,oNB,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
return oPB
}
cLB.wxXCkey=2
_2z(z,55,hMB,e,s,gg,cLB,'item','index','index')
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,58,e,s,gg)){oJB.wxVkey=1
}
var tSB=_n('view')
_rz(z,tSB,'class',59,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,60,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,61,e,s,gg)){bUB.wxVkey=1
}
eTB.wxXCkey=1
bUB.wxXCkey=1
_(bGB,tSB)
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
oJB.wxXCkey=1
_(cW,bGB)
oX.wxXCkey=1
oX.wxXCkey=3
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic/card/index.wxml'] = [$gwx5_XC_8, './package/component/topic/card/index.wxml'];else __wxAppCode__['package/component/topic/card/index.wxml'] = $gwx5_XC_8( './package/component/topic/card/index.wxml' );
	;__wxRoute = "package/component/topic/card/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic/card/index.js";define("package/component/topic/card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../../utils/debounce.js")),e=i(require("../../../../requests/request.js"));function i(t){return t&&t.__esModule?t:{default:t}}Component({properties:{itemdata:Object},data:{},methods:{clickTopic:(0,t.default)((function(t){var e=t.currentTarget.dataset,i=e.obj,a={source:"index",pid:e.id};if(getApp().ah_stat().Event.stat("evt","click","autowx_topic_detail_click",a),10!==i.contentType)wx.navigateTo({url:"/package/pages/topic/topic?id=".concat(i.id)});else{var o=i._postContent,r=o.outerType,n=o.outerId;wx.navigateTo({url:"/view/article/show?articleid=".concat(n,"&type=").concat(12==r?4:1)})}}),300),likeThisTopic:(0,t.default)((function(t){var i=this,a=t.currentTarget.dataset.target;if(!a.isliked){var o=wx.getStorageSync("cachekey.userinfo");if(o){var r={data:{uc_ticket:o.data.session,userid:o.data.userid,targetId:a.id,targetType:1}};e.default.addLikeCount(r).then((function(t){0!==t.returncode&&2001!==t.returncode||i.setData({"itemdata.isliked":1,"itemdata.postLikeCount":parseInt(a.postLikeCount)+1},(function(){a.isliked=1,a.postLikeCount=parseInt(a.postLikeCount)+1,i.triggerEvent("myevent")}))}))}else wx.navigateTo({url:"/view/login/login"})}}),500)}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic/card/index.js'});require("package/component/topic/card/index.js");$gwx5_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_9 || [];
function gz$gwx5_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'giftdata']],[3,'show']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_9=true;
var x=['./package/component/topic/gift/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_9_1()
var xWB=_v()
_(r,xWB)
if(_oz(z,0,e,s,gg)){xWB.wxVkey=1
}
xWB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic/gift/index.wxml'] = [$gwx5_XC_9, './package/component/topic/gift/index.wxml'];else __wxAppCode__['package/component/topic/gift/index.wxml'] = $gwx5_XC_9( './package/component/topic/gift/index.wxml' );
	;__wxRoute = "package/component/topic/gift/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic/gift/index.js";define("package/component/topic/gift/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({properties:{pid:{type:Number,value:0},giftdata:{type:Object,value:{show:!0}}},data:{},methods:{jumpToH5:(0,e.default)((function(t){var e=t.currentTarget.dataset.pid;if(e){var a="https://follow.m.autohome.com.cn/lottery?pid=".concat(e,"#/");encodeURIComponent(a);wx.navigateTo({url:"/activity-package/topic/index?pid=".concat(e)})}}),300)}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic/gift/index.js'});require("package/component/topic/gift/index.js");$gwx5_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_10 || [];
function gz$gwx5_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,0]])
Z([a,[3,'images images-'],[[2,'?:'],[[2,'==='],[[7],[3,'imageSize']],[1,3]],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,3]],[1,3],[[6],[[7],[3,'images']],[3,'length']]],[[2,'?:'],[[2,'<='],[[6],[[7],[3,'images']],[3,'length']],[1,4]],[[6],[[7],[3,'images']],[3,'length']],[1,9]]],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'imageSize']],[1,9]],[1,'images-size'],[1,'']]])
Z([[7],[3,'images']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[[7],[3,'imageSize']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'imageSize']],[1,3]],[[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_10=true;
var x=['./package/component/topic/images/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_10_1()
var fYB=_v()
_(r,fYB)
if(_oz(z,0,e,s,gg)){fYB.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',1,e,s,gg)
var o2B=_v()
_(cZB,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_v()
_(a6B,e8B)
if(_oz(z,4,l5B,o4B,gg)){e8B.wxVkey=1
}
e8B.wxXCkey=1
return a6B
}
o2B.wxXCkey=2
_2z(z,2,c3B,e,s,gg,o2B,'item','index','index')
var h1B=_v()
_(cZB,h1B)
if(_oz(z,5,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
_(fYB,cZB)
}
fYB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic/images/index.wxml'] = [$gwx5_XC_10, './package/component/topic/images/index.wxml'];else __wxAppCode__['package/component/topic/images/index.wxml'] = $gwx5_XC_10( './package/component/topic/images/index.wxml' );
	;__wxRoute = "package/component/topic/images/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic/images/index.js";define("package/component/topic/images/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{preview:{type:Boolean,value:!1},imageSize:{type:Number,value:3},images:{type:Array,value:[]}},data:{},methods:{previewImage:(0,r.default)((function(e){if(this.data.preview){var r=e.currentTarget.dataset,t=r.current,a=r.urls.map((function(e){return e.url}));wx.previewImage({current:t,urls:a})}else this.triggerEvent("click")}),300)}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic/images/index.js'});require("package/component/topic/images/index.js");$gwx5_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_11 || [];
function gz$gwx5_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'video']],[3,'show']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_11=true;
var x=['./package/component/topic/video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_11_1()
var o0B=_v()
_(r,o0B)
if(_oz(z,0,e,s,gg)){o0B.wxVkey=1
}
o0B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic/video/index.wxml'] = [$gwx5_XC_11, './package/component/topic/video/index.wxml'];else __wxAppCode__['package/component/topic/video/index.wxml'] = $gwx5_XC_11( './package/component/topic/video/index.wxml' );
	;__wxRoute = "package/component/topic/video/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic/video/index.js";define("package/component/topic/video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../../utils/debounce.js")),t=i(require("../../../../requests/request.js"));function i(e){return e&&e.__esModule?e:{default:e}}var a="";function o(e){e.setData({bufferShow:!0}),clearTimeout(a),a=setTimeout((function(){e.setData({bufferShow:!1,"video.playing":!0})}),300)}Component({properties:{clickplay:{type:Boolean,value:!1},videotype:{type:String,value:""},videoid:{type:Number,value:0},video:{type:Object,value:{show:!0},observer:function(e,t){this.data.clickplay&&"small"!=this.data.videotype&&this.__getExplainVideoUrl(e)}}},data:{videoSrc:""},methods:{jumpToVideo:(0,e.default)((function(e){var t=this.data,i=t.videotype,a=t.videoid,o=t.video;t.clickplay?"small"!==i?this.tapPlayer(o):wx.navigateTo({url:"/detailpackage/pages/littlevideo/index?id=".concat(a)}):this.triggerEvent("click")}),300),__getExplainVideoUrl:function(e){if("small"!==this.data.videotype&&e.mid){var i=this,a={data:{mid:e.mid}};t.default.getVideoSrc(a).then((function(e){var t=e.mediainfos[0];i.setData({videoSrc:t.copies[t.copies.length-1].playurl},(function(){i.tapPlayer(t)}))}))}},tapPlayer:function(e){var t=this;new Promise((function(e,t){try{var i=wx.getStorageSync("checkWifi");i&&1!==i?t():wx.getNetworkType({success:function(i){var a=i.networkType;"wifi"!==a&&"none"!==a?e():t()},fail:function(){t()}})}catch(e){t()}})).then((function(){wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(i){i.confirm?(wx.setStorage({key:"checkWifi",data:2}),t.setData({isplay:!0,videoSrc:e.copies[0].playurl},(function(){o(t)}))):wx.setStorage({key:"checkWifi",data:1})}})})).catch((function(){t.setData({isplay:!0},(function(){o(t)}))}))}}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic/video/index.js'});require("package/component/topic/video/index.js");$gwx5_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_12 || [];
function gz$gwx5_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'votedata']],[3,'show']]])
Z([a,[3,'vote '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'votedata']],[3,'voteIndex']],[[2,'-'],[1,1]]],[1,'vote-box--chose'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'votedata']],[3,'voteIndex']],[1,100]])
Z([[6],[[7],[3,'votedata']],[3,'options']])
Z([3,'index'])
Z([3,'voteAction'])
Z([a,[3,'vote-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'votedata']],[3,'voteIndex']],[[7],[3,'index']]],[1,'vote-item--checked'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'votedata']],[3,'endTime']])
Z([[6],[[7],[3,'votedata']],[3,'pid']])
Z([[6],[[7],[3,'votedata']],[3,'voteIndex']])
Z([[2,'>'],[[6],[[7],[3,'votedata']],[3,'voteIndex']],[[2,'-'],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_12=true;
var x=['./package/component/topic/vote/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_12_1()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',1,e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,2,e,s,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(fCC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_mz(z,'view',['catchtap',5,'class',1,'data-current',2,'data-endtime',3,'data-pid',4,'data-vote',5],[],oHC,cGC,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,11,oHC,cGC,gg)){eLC.wxVkey=1
}
eLC.wxXCkey=1
_(lIC,tKC)
return lIC
}
hEC.wxXCkey=2
_2z(z,3,oFC,e,s,gg,hEC,'item','index','index')
cDC.wxXCkey=1
_(oBC,fCC)
}
oBC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic/vote/index.wxml'] = [$gwx5_XC_12, './package/component/topic/vote/index.wxml'];else __wxAppCode__['package/component/topic/vote/index.wxml'] = $gwx5_XC_12( './package/component/topic/vote/index.wxml' );
	;__wxRoute = "package/component/topic/vote/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic/vote/index.js";define("package/component/topic/vote/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=n(require("../../../../utils/debounce.js")),r=n(require("../../../../requests/request.js"));function n(e){return e&&e.__esModule?e:{default:e}}function i(){var e=wx.getStorageSync("topicVoteIds");if(e){var t=(new Date).getTime(),r=e;return r=(r=r.filter((function(e){return e.endtime>t}))).filter((function(e){return e.overtime>t}))}return[]}Component({properties:{votedata:{type:Object,value:{show:!0},observer:function(e,t){if(n=e.pid,i().map((function(e){return e.pid})).indexOf(n)>=0){var r=function(e){return i().filter((function(t){return t.pid===e}))[0].current}(e.pid);this.setData({"votedata.voteIndex":r})}var n}}},data:{},methods:{voteAction:(0,t.default)((function(t){var n=this,o=t.currentTarget.dataset,a=o.endtime,u=o.vote,s=o.pid,c=o.current;if(u>-1)this.triggerEvent("click",{currentTarget:{dataset:{id:s}}});else{if(Date.parse(new Date)>=a)return wx.showToast({icon:"none",title:"投票已结束"}),void this.setData({"votedata.voteIndex":100});var d=wx.getStorageSync("cachekey.userinfo");if(d){var v={data:{uc_ticket:d.data.session,pid:s,op:c}};r.default.postTopicVoteCommit(v).then((function(t){if(0===t.returncode){var r=t.result;n.setData({"votedata.options":r.options,"votedata.voteIndex":r.voteIndex},(function(){!function(t,r,n){var o=i(),a={pid:t,endtime:n,overtime:(new Date).getTime()+36e5,current:r};wx.setStorageSync("topicVoteIds",[].concat(e(o),[a]))}(s,c,a)}))}}))}else wx.navigateTo({url:"/view/login/login"})}}),300)}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic/vote/index.js'});require("package/component/topic/vote/index.js");$gwx5_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_13 || [];
function gz$gwx5_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_13=true;
var x=['./package/pages/caichejia/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/caichejia/index.wxml'] = [$gwx5_XC_13, './package/pages/caichejia/index.wxml'];else __wxAppCode__['package/pages/caichejia/index.wxml'] = $gwx5_XC_13( './package/pages/caichejia/index.wxml' );
	;__wxRoute = "package/pages/caichejia/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/caichejia/index.js";define("package/pages/caichejia/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{url:"https://m.autohome.com.cn/activity/2018/tanabata"},onLoad:function(t){getApp().ah_stat().Page.init()},onShareAppMessage:function(t){return getApp().globalShareAction({title:"逛车展猜价格，gopro 运动相机、米家扫地机器人任性送！",path:"/package/pages/caichejia/index",imageUrl:"https://s.autoimg.cn/topic/chengduStrategy/img/strategy-share.jpg"})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/caichejia/index.js'});require("package/pages/caichejia/index.js");$gwx5_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_14 || [];
function gz$gwx5_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrolltolower'])
Z([3,'list-scroll'])
Z([[7],[3,'list']])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([a,[3,'tmpl_'],[[6],[[7],[3,'item']],[3,'tmpltype']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_14=true;
var x=['./package/pages/chezhan/article/list.wxml','../tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_14_1()
var xOC=e_[x[0]].i
_ai(xOC,x[1],e_,x[0],1,2)
var oPC=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',0,'class',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_v()
_(cUC,lWC)
var aXC=_oz(z,4,oTC,hSC,gg)
var tYC=_gd(x[0],aXC,e_,d_)
if(tYC){
var eZC=_1z(z,3,oTC,hSC,gg) || {}
var cur_globalf=gg.f
lWC.wxXCkey=3
tYC(eZC,eZC,lWC,gg)
gg.f=cur_globalf
}
else _w(aXC,x[0],1,170)
return cUC
}
fQC.wxXCkey=2
_2z(z,2,cRC,e,s,gg,fQC,'item','index','')
_(r,oPC)
xOC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/article/list.wxml'] = [$gwx5_XC_14, './package/pages/chezhan/article/list.wxml'];else __wxAppCode__['package/pages/chezhan/article/list.wxml'] = $gwx5_XC_14( './package/pages/chezhan/article/list.wxml' );
	;__wxRoute = "package/pages/chezhan/article/list";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/chezhan/article/list.js";define("package/pages/chezhan/article/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../requests/request");Page({data:{pageid:"",list:[]},onLoad:function(){getApp().ah_stat().Page.init(),this.getAutoShowArticle()},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/chezhan/article/list"})},getAutoShowArticle:function(){var a=this,i={data:{pageid:this.data.pageid}};e.getAutoShowArticle(i).then((function(e){var i=e.result.items;i=i.map((function(e,a){return t(t({},e),{},{tmpltype:e.image.length>1?1:0})})),i=a.data.list.concat(i),a.setData({list:i,pageid:e.result.pageId});var r=!1;0==i.length&&(r=!0),a.setData({lowerbusy:r}),wx.stopPullDownRefresh()})).catch((function(t){util.error(t),a.showToast({title:"加载失败"})}))},scrolltolower:function(){this.data.lowerbusy||(this.setData({lowerbusy:!0}),this.getAutoShowArticle())},tapNews:function(t){var e=t.currentTarget.dataset.id?t.currentTarget.dataset:t.detail.target.dataset,a=e.id,i=e.type;t.detail.formId;wx.navigateTo({url:"/view/article/show?articleid=".concat(a,"&type=").concat(i)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/chezhan/article/list.js'});require("package/pages/chezhan/article/list.js");$gwx5_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_15 || [];
function gz$gwx5_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrolltolower'])
Z([3,'list-scroll'])
Z([[7],[3,'list']])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'selectIndex',[[7],[3,'selectIndex']]]])
Z([3,'tmpl_7'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_15=true;
var x=['./package/pages/chezhan/image/list.wxml','../tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_15_1()
var o2C=e_[x[0]].i
_ai(o2C,x[1],e_,x[0],1,2)
var x3C=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',0,'class',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_v()
_(o8C,o0C)
var lAD=_oz(z,4,h7C,c6C,gg)
var aBD=_gd(x[0],lAD,e_,d_)
if(aBD){
var tCD=_1z(z,3,h7C,c6C,gg) || {}
var cur_globalf=gg.f
o0C.wxXCkey=3
aBD(tCD,tCD,o0C,gg)
gg.f=cur_globalf
}
else _w(lAD,x[0],1,170)
return o8C
}
o4C.wxXCkey=2
_2z(z,2,f5C,e,s,gg,o4C,'item','index','')
_(r,x3C)
o2C.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/image/list.wxml'] = [$gwx5_XC_15, './package/pages/chezhan/image/list.wxml'];else __wxAppCode__['package/pages/chezhan/image/list.wxml'] = $gwx5_XC_15( './package/pages/chezhan/image/list.wxml' );
	;__wxRoute = "package/pages/chezhan/image/list";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/chezhan/image/list.js";define("package/pages/chezhan/image/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../requests/request"),a=require("../../../../utils/util.js");Page({data:{pageid:"",list:[]},onLoad:function(){this.getAutoShowPicList()},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/chezhan/image/list"})},getAutoShowPicList:function(){var i=this,s={data:{pageid:this.data.pageid}};e.getAutoShowPicList(s).then((function(e){var a=e.result.result.list,s=!1;0==(a=a.map((function(e,a){return t(t({},e),{},{seriesid:e.seriesIds[0]})}))).length&&(s=!0),a=i.data.list.concat(a),i.setData({list:a,pageid:e.result.result.pageId,lowerbusy:s}),wx.stopPullDownRefresh()})).catch((function(t){a.error(t),i.showToast({title:"加载失败"})}))},scrolltolower:function(){this.data.lowerbusy||(this.setData({lowerbusy:!0}),this.getAutoShowPicList())},tapImage:function(t){var e=t.currentTarget.dataset,a=e.seriesid,i=e.name;wx.navigateTo({url:"/car-package/pages/pic/list/index?seriesid=".concat(a,"&seriesname=").concat(i)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/chezhan/image/list.js'});require("package/pages/chezhan/image/list.js");$gwx5_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_16 || [];
function gz$gwx5_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrolltolower'])
Z([3,'list-scroll'])
Z([[7],[3,'list']])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'tmpl_6'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_16=true;
var x=['./package/pages/chezhan/live/list.wxml','../tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_16_1()
var bED=e_[x[0]].i
_ai(bED,x[1],e_,x[0],1,2)
var oFD=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',0,'class',1],[],e,s,gg)
var xGD=_v()
_(oFD,xGD)
var oHD=function(cJD,fID,hKD,gg){
var cMD=_v()
_(hKD,cMD)
var oND=_oz(z,4,cJD,fID,gg)
var lOD=_gd(x[0],oND,e_,d_)
if(lOD){
var aPD=_1z(z,3,cJD,fID,gg) || {}
var cur_globalf=gg.f
cMD.wxXCkey=3
lOD(aPD,aPD,cMD,gg)
gg.f=cur_globalf
}
else _w(oND,x[0],1,170)
return hKD
}
xGD.wxXCkey=2
_2z(z,2,oHD,e,s,gg,xGD,'item','index','')
_(r,oFD)
bED.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/live/list.wxml'] = [$gwx5_XC_16, './package/pages/chezhan/live/list.wxml'];else __wxAppCode__['package/pages/chezhan/live/list.wxml'] = $gwx5_XC_16( './package/pages/chezhan/live/list.wxml' );
	;__wxRoute = "package/pages/chezhan/live/list";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/chezhan/live/list.js";define("package/pages/chezhan/live/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../requests/request"),i=require("../../../../utils/util.js");Page({data:{pageid:"",list:[]},onLoad:function(){getApp().ah_stat().Page.init(),this.getAutoShowLiveList()},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/chezhan/live/list"})},getAutoShowLiveList:function(){var a=this,s={data:{pageid:this.data.pageid}};e.getAutoShowLiveList(s).then((function(e){var s={0:"预告",1:"直播中",2:"重播",3:"暂停"},r=e.result.list,o=!1;0==(r=r.map((function(e,a){return e.livestarttime=new Date(e.createTime),t(t({},e),{},{liveType:s[e.live_livePublishStatus],live_startTime:i.formatDay(e.livestarttime)})}))).length&&(o=!0),r=a.data.list.concat(r),a.setData({list:r,pageid:e.result.pageId,lowerbusy:o}),wx.stopPullDownRefresh()})).catch((function(t){i.error(t),a.showToast({title:"加载失败"})}))},scrolltolower:function(){this.data.lowerbusy||(this.setData({lowerbusy:!0}),this.getAutoShowLiveList())},tapLive:function(t){var e=t.currentTarget.dataset.id;wx.navigateTo({url:"/view/home/live/show?id=".concat(e)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/chezhan/live/list.js'});require("package/pages/chezhan/live/list.js");$gwx5_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_17 || [];
function gz$gwx5_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'selectIndex',[[7],[3,'selectIndex']]]])
Z([3,'tmpl_3'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_17=true;
var x=['./package/pages/chezhan/video/list.wxml','../tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_17_1()
var eRD=e_[x[0]].i
_ai(eRD,x[1],e_,x[0],1,2)
var bSD=_v()
_(r,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_v()
_(fWD,hYD)
var oZD=_oz(z,2,oVD,xUD,gg)
var c1D=_gd(x[0],oZD,e_,d_)
if(c1D){
var o2D=_1z(z,1,oVD,xUD,gg) || {}
var cur_globalf=gg.f
hYD.wxXCkey=3
c1D(o2D,o2D,hYD,gg)
gg.f=cur_globalf
}
else _w(oZD,x[0],1,120)
return fWD
}
bSD.wxXCkey=2
_2z(z,0,oTD,e,s,gg,bSD,'item','index','')
eRD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/video/list.wxml'] = [$gwx5_XC_17, './package/pages/chezhan/video/list.wxml'];else __wxAppCode__['package/pages/chezhan/video/list.wxml'] = $gwx5_XC_17( './package/pages/chezhan/video/list.wxml' );
	;__wxRoute = "package/pages/chezhan/video/list";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/chezhan/video/list.js";define("package/pages/chezhan/video/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../requests/request"),i=require("../../../../utils/util.js");function o(e,a){e.setData({selectIndex:a,bufferShow:!0}),clearTimeout(t),t=setTimeout((function(){e.setData({bufferShow:!1})}),300)}Page({data:{pageid:"",list:[]},onLoad:function(){getApp().ah_stat().Page.init(),this.getAutoShowVideoList()},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/chezhan/video/list"})},getAutoShowVideoList:function(){var t=this,o={data:{pageid:this.data.pageid}};a.getAutoShowVideoList(o).then((function(a){var o=a.result.items,n=!1;0==(o=o.map((function(t,a){return e(e({},t),{},{duration:i.secondToDate(t.duration)})}))).length&&(n=!0),o=t.data.list.concat(o),t.setData({list:o,pageid:a.result.pageId,lowerbusy:n}),wx.stopPullDownRefresh()})).catch((function(e){i.error(e),t.showToast({title:"加载失败"})}))},onReachBottom:function(){this.data.lowerbusy||(this.setData({lowerbusy:!0}),this.getAutoShowVideoList())},tapPlayer:function(t){var e=t.currentTarget.dataset.index,a=this;new Promise((function(t,e){try{var a=wx.getStorageSync("checkWifi");a&&1!==a?e():wx.getNetworkType({success:function(a){var i=a.networkType;"wifi"!==i&&"none"!==i?t():e()},fail:function(){e()}})}catch(t){e()}})).then((function(){wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(t){t.confirm?(wx.setStorage({key:"checkWifi",data:2}),o(a)):wx.setStorage({key:"checkWifi",data:1})}})})).catch((function(){o(a,e)}))},tapVideo:function(t){this.setData({selectIndex:!1});var e=t.currentTarget.dataset,a=e.id;e.listtype;wx.navigateTo({url:"/detailpackage/pages/original-video/index?objectid=".concat(a)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/chezhan/video/list.js'});require("package/pages/chezhan/video/list.js");$gwx5_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_18 || [];
function gz$gwx5_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_18=true;
var x=['./package/pages/diaocha/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/diaocha/index.wxml'] = [$gwx5_XC_18, './package/pages/diaocha/index.wxml'];else __wxAppCode__['package/pages/diaocha/index.wxml'] = $gwx5_XC_18( './package/pages/diaocha/index.wxml' );
	;__wxRoute = "package/pages/diaocha/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/diaocha/index.js";define("package/pages/diaocha/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(a){getApp().ah_stat().Page.init()},onShareAppMessage:function(a){return getApp().globalShareAction({title:"匹配一下你的口味--用户有奖小调查",path:"/package/pages/diaocha/index"})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/diaocha/index.js'});require("package/pages/diaocha/index.js");$gwx5_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_19 || [];
function gz$gwx5_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_19=true;
var x=['./package/pages/ershou/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/ershou/detail.wxml'] = [$gwx5_XC_19, './package/pages/ershou/detail.wxml'];else __wxAppCode__['package/pages/ershou/detail.wxml'] = $gwx5_XC_19( './package/pages/ershou/detail.wxml' );
	;__wxRoute = "package/pages/ershou/detail";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/ershou/detail.js";define("package/pages/ershou/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(t){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_h5_pv",{webUrl:t.url}),this.setData({url:"".concat(t.url,"?sourcename=ahxiaochengxu&a=1")})},onShareAppMessage:function(t){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/ershou/detail?url=".concat(this.data.url)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/ershou/detail.js'});require("package/pages/ershou/detail.js");$gwx5_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_20 || [];
function gz$gwx5_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_20=true;
var x=['./package/pages/h5/chexian.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/h5/chexian.wxml'] = [$gwx5_XC_20, './package/pages/h5/chexian.wxml'];else __wxAppCode__['package/pages/h5/chexian.wxml'] = $gwx5_XC_20( './package/pages/h5/chexian.wxml' );
	;__wxRoute = "package/pages/h5/chexian";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/h5/chexian.js";define("package/pages/h5/chexian.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(a){getApp().ah_stat().Page.init()},onShareAppMessage:function(a){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/h5/chexian"})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/h5/chexian.js'});require("package/pages/h5/chexian.js");$gwx5_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_21 || [];
function gz$gwx5_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_21=true;
var x=['./package/pages/h5/fuli/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/h5/fuli/index.wxml'] = [$gwx5_XC_21, './package/pages/h5/fuli/index.wxml'];else __wxAppCode__['package/pages/h5/fuli/index.wxml'] = $gwx5_XC_21( './package/pages/h5/fuli/index.wxml' );
	;__wxRoute = "package/pages/h5/fuli/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/h5/fuli/index.js";define("package/pages/h5/fuli/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{url:""},onLoad:function(t){getApp().ah_stat().Page.init(),t.url?(t.url=decodeURIComponent(t.url),console.log(t.url),this.setData({url:t.url})):this.setData({url:"https://i.m.autohome.com.cn/jp_activity/xcx#pvareaid=6825818"})},getmessage:function(t){console.log(t);var a="https:"+t.detail.data[0].shareurl;this.data.url=a},onShareAppMessage:function(t){var a=encodeURIComponent(this.data.url);return getApp().globalShareAction({title:"1000000车友福利任性送！",imageUrl:"https://www2.autoimg.cn/newsdfs/g1/M0B/BF/21/autohomecar__ChsEj1wJ4iiATTP1AAHNVK-5fRk174.png",path:"/package/pages/h5/fuli/index?url=".concat(a)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/h5/fuli/index.js'});require("package/pages/h5/fuli/index.js");$gwx5_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_22 || [];
function gz$gwx5_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_22=true;
var x=['./package/pages/h5/icssales.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/h5/icssales.wxml'] = [$gwx5_XC_22, './package/pages/h5/icssales.wxml'];else __wxAppCode__['package/pages/h5/icssales.wxml'] = $gwx5_XC_22( './package/pages/h5/icssales.wxml' );
	;__wxRoute = "package/pages/h5/icssales";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/h5/icssales.js";define("package/pages/h5/icssales.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(t){getApp().ah_stat().Page.init();var a=t.brandId,i=t.cityId;this.setData({brandId:a,cityId:i})},onReady:function(){wx.setNavigationBarTitle({title:"汽车之家"})},onShareAppMessage:function(t){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/h5/icssales?brandId=".concat(this.data.brandId,"&cityId=").concat(this.data.cityId)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/h5/icssales.js'});require("package/pages/h5/icssales.js");$gwx5_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_23 || [];
function gz$gwx5_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_23=true;
var x=['./package/pages/h5/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_23_1()
var x9D=_v()
_(r,x9D)
if(_oz(z,0,e,s,gg)){x9D.wxVkey=1
}
x9D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/h5/index/index.wxml'] = [$gwx5_XC_23, './package/pages/h5/index/index.wxml'];else __wxAppCode__['package/pages/h5/index/index.wxml'] = $gwx5_XC_23( './package/pages/h5/index/index.wxml' );
	;__wxRoute = "package/pages/h5/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/h5/index/index.js";define("package/pages/h5/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../../../utils/aes.js")),n=require("../../../../utils/city.js"),i=r(require("../../../../service/location"));function r(e){return e&&e.__esModule?e:{default:e}}var o,c="",s=getApp().globalData.scene;function d(e){var t=e.split("?")[0],a=(t=t.replace(/.html/,"")).split("/");return a[a.length-1]}function p(e,t){var n="";try{var i=wx.getStorageSync("selcity");n=i&&i.id?i.id:t.cityid}catch(e){}var r=wx.getStorageSync("cachekey.userinfo");if(r&&r.data){var o=r.data.session,c=a.default.AES.encrypt(o,a.default.enc.Utf8.parse("_sessionFromMini"),{iv:a.default.enc.Utf8.parse("0000000000000000"),mode:a.default.mode.CBC,padding:a.default.pad.Pkcs7}).toString(),s=encodeURIComponent(c.trim().replace(/[\r\n]/g,""));return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&cookieCityId=").concat(n,"&type=wxMiniprogram&sessionLogin=").concat(s,"&returnUrl=").concat(encodeURIComponent(e))}return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&cookieCityId=").concat(n,"&type=wxMiniprogram&returnUrl=").concat(encodeURIComponent(e))}Page({data:{count:0,openid:"",needLoginBackReload:!1,reloadAction:!1,pcmxImpressUrls:[]},onLoad:(o=t(e().mark((function t(a){var n,i,r,o,c,l,u,h,g,m,f,x,v,y,C,U,S,I;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!getApp().globalCurrentPageStatus()){e.next=3;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 3:return console.log(a),this.getUserOpenId(),n=a.url,i=a.sharetitle,r=a.shareimage,o=a.needlogin,c=a.hideShareMenu,l=a.pagePvId,e.next=8,this.getLocation();case 8:if(u=this.data.area,getApp().ah_stat().Page.init({webUrl:n}),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_h5_pv",{webUrl:n}),l&&getApp().AH_STAT.Event.stat("evt","pv",l,{webUrl:n}),h=decodeURIComponent(n),h=decodeURIComponent(h),!(1036===s&&h.indexOf("m.che168.com")>-1)){e.next=20;break}if(!(h.indexOf("sourcename=ahxiaochengxu")>-1&&-1===h.indexOf("caroption_0_"))){e.next=20;break}return g=d(h),m="/usedcar-package/pages/carinfo/index?id=".concat(g,"&linkid=xs_wxapp_9999999999_WXQCZJESCBY3_0000_OdLV7KSY"),wx.redirectTo({url:m}),e.abrupt("return");case 20:f=h.indexOf("quickapp-h5")>=0&&h.indexOf("/final-price")>=0,x=h.indexOf("fe.dev")>=0&&h.indexOf("/final-price")>=0,v=h.indexOf("quickapp-h5")>=0&&h.indexOf("/finalprice")>=0,y=h.indexOf("fe.dev")>=0&&h.indexOf("/finalprice")>=0,C=h.indexOf("quickapp-h5")>=0&&h.indexOf("/butie")>=0,U=h.indexOf("fe.dev")>=0&&h.indexOf("/butie")>=0,(f||x||v||y||C||U)&&((S=wx.getStorageSync("selcity"))&&S.id&&(h="".concat(h).concat(h.indexOf("?")>=0?"&":"?","cityid=").concat(S.id)),(I=wx.getStorageSync("selectCityTimestamp"))&&(h="".concat(h).concat(h.indexOf("?")>=0?"&":"?","selCityTimestamp=").concat(I))),1==c&&wx.hideShareMenu(),this.setData({url:o?p(decodeURIComponent(n),u):h,sharetitle:i||"",shareimage:r?decodeURIComponent(r):""});case 29:case"end":return e.stop()}}),t,this)}))),function(e){return o.apply(this,arguments)}),onShow:function(){this.data.reloadAction&&(this.loginBackReload(),this.data.reloadAction=!1)},onUnload:function(){clearTimeout(c)},getMessageData:function(e){var t=this;console.log(e);var a=0;try{e.detail.data&&e.detail.data.map((function(e){"makeShareInfo"===e.agreement&&(t.data.shareData=e.data),"makeCityId"===e.agreement&&(a=e.data.cityId)}))}catch(e){}if(a){var i=(0,n.retrievalCity)(a),r=getCurrentPages();if(i){var o={isCache:!0,id:a,name:i.cname,provinceid:i.pid,provincename:i.pname};r[r.length-2].setData({selcity:o}),wx.setStorageSync("selcity",o);var c=parseInt(Date.parse(new Date)/1e3);wx.setStorageSync("selectCityTimestamp",c)}}},getUserOpenId:function(){var e=this;clearTimeout(c);var t=this.data,a=t.openid,n=t.count;a||n>5||(this.data.count=n+1,this.data.openid=getApp().globalData.openid,c=setTimeout((function(){e.getUserOpenId()}),1e3))},getLocation:function(){var a=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.default.getArea();case 2:n=e.sent,a.setData({area:n});case 4:case"end":return e.stop()}}),t)})))()},onShareAppMessage:function(e){var t=encodeURIComponent(this.data.url);this.options.needlogin&&(t=this.options.url);var a=this.data.shareimage,n=this.data.sharetitle,i=this.data.shareData;try{i&&(i.title&&(n=i.title),i.imageUrl&&(a=i.imageUrl),i.path&&(t=encodeURIComponent(i.path)))}catch(e){}return getApp().globalShareAction({title:n||"汽车之家",imageUrl:a||"",path:"/package/pages/h5/index/index?url=".concat(t,"&needlogin=").concat(this.options.needlogin?1:"","&sharetitle=").concat(n,"&shareimage=").concat(encodeURIComponent(a))})},loginBackReload:function(){var e=this,t=this.options,a=t.url,n=t.sharetitle,i=t.shareimage;this.setData({url:"",sharetitle:n||"",shareimage:i?decodeURIComponent(i):""},(function(){setTimeout((function(){e.setData({url:decodeURIComponent(a)})}),100)}))}});
},{isPage:true,isComponent:true,currentFile:'package/pages/h5/index/index.js'});require("package/pages/h5/index/index.js");$gwx5_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_24 || [];
function gz$gwx5_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_24=true;
var x=['./package/pages/h5/miaosha/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_24_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/h5/miaosha/index.wxml'] = [$gwx5_XC_24, './package/pages/h5/miaosha/index.wxml'];else __wxAppCode__['package/pages/h5/miaosha/index.wxml'] = $gwx5_XC_24( './package/pages/h5/miaosha/index.wxml' );
	;__wxRoute = "package/pages/h5/miaosha/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/h5/miaosha/index.js";define("package/pages/h5/miaosha/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(a){getApp().ah_stat().Page.init()},onShareAppMessage:function(a){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/h5/miaosha/index"})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/h5/miaosha/index.js'});require("package/pages/h5/miaosha/index.js");$gwx5_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_25 || [];
function gz$gwx5_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_25=true;
var x=['./package/pages/h5/tiantianpai/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/h5/tiantianpai/index.wxml'] = [$gwx5_XC_25, './package/pages/h5/tiantianpai/index.wxml'];else __wxAppCode__['package/pages/h5/tiantianpai/index.wxml'] = $gwx5_XC_25( './package/pages/h5/tiantianpai/index.wxml' );
	;__wxRoute = "package/pages/h5/tiantianpai/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/h5/tiantianpai/index.js";define("package/pages/h5/tiantianpai/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(a){getApp().ah_stat().Page.init()},onShareAppMessage:function(a){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/h5/tiantianpai/index"})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/h5/tiantianpai/index.js'});require("package/pages/h5/tiantianpai/index.js");$gwx5_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_26 || [];
function gz$gwx5_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_26=true;
var x=['./package/pages/h5/yiju/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_26_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/h5/yiju/index.wxml'] = [$gwx5_XC_26, './package/pages/h5/yiju/index.wxml'];else __wxAppCode__['package/pages/h5/yiju/index.wxml'] = $gwx5_XC_26( './package/pages/h5/yiju/index.wxml' );
	;__wxRoute = "package/pages/h5/yiju/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/h5/yiju/index.js";define("package/pages/h5/yiju/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(a){getApp().ah_stat().Page.init()},onShareAppMessage:function(a){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/h5/yiju/index"})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/h5/yiju/index.js'});require("package/pages/h5/yiju/index.js");$gwx5_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_27 || [];
function gz$gwx5_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([1,true])
Z([3,'热门车主话题'])
Z([[7],[3,'loadingPageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_27=true;
var x=['./package/pages/hot-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_27_1()
var oDE=_n('view')
_rz(z,oDE,'class',0,e,s,gg)
var cEE=_mz(z,'app-navigation',['back',1,'title',1],[],e,s,gg)
_(oDE,cEE)
var oFE=_n('app-load-more')
_rz(z,oFE,'loadEnd',3,e,s,gg)
_(oDE,oFE)
_(r,oDE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/hot-topic/index.wxml'] = [$gwx5_XC_27, './package/pages/hot-topic/index.wxml'];else __wxAppCode__['package/pages/hot-topic/index.wxml'] = $gwx5_XC_27( './package/pages/hot-topic/index.wxml' );
	;__wxRoute = "package/pages/hot-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/hot-topic/index.js";define("package/pages/hot-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../requests/request"),a=require("../../../utils/util");Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,pageIndex:1,pageCount:1,list:[],loadingPageEnd:!1},onLoad:function(t){t=a.handleParameters(t),getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_nearby_topics_pv"),this.getTopicList()},onReachBottom:function(t){this.data.loadingPageEnd||this.data.loading||(this.data.pageIndex=this.data.pageIndex+1,this.data.loading=!0,this.getTopicList())},getTopicList:function(){var e=this;t.getAppTopicList({data:{_appid:"app",pageSize:10,pageIndex:this.data.pageIndex}}).then((function(t){if(e.data.loading=!1,0==t.returncode){var i=t.result.list||[];i.forEach((function(t){t.pvCount=a.handelViewCount(t.pvCount),t.publishCount=a.handelViewCount(t.publishCount)})),i=e.data.list.concat(i),e.setData({list:i,pageCount:t.result.pageCount,loadingPageEnd:t.result.pageCount<=e.data.pageIndex})}}))},itemTap:function(t){var a=t.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","hot_carowner_topic_item_click",{id:a}),wx.navigateTo({url:"/package/pages/topic-aggregation/index?id=".concat(a)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/hot-topic/index.js'});require("package/pages/hot-topic/index.js");$gwx5_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_28 || [];
function gz$gwx5_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'search-container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'!'],[[7],[3,'keyWord']]])
Z([[7],[3,'recommendList']])
Z([3,'index'])
Z([3,'selectLocation'])
Z([3,'search-result-option'])
Z([[7],[3,'item']])
Z([3,'recommend'])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'addr']],[3,'length']],[1,1]])
Z([[2,'==='],[[7],[3,'currentRegin']],[1,'jingnei']])
Z([[7],[3,'jingNeiList']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'jingnei'])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'address']],[3,'length']],[1,1]])
Z([[2,'==='],[[7],[3,'currentRegin']],[1,'jingwai']])
Z([[7],[3,'selectPopShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_28=true;
var x=['./package/pages/select-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_28_1()
var tIE=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,tIE)
var eJE=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,5,e,s,gg)){bKE.wxVkey=1
var oLE=_v()
_(bKE,oLE)
var xME=function(fOE,oNE,cPE,gg){
var oRE=_mz(z,'view',['bindtap',8,'class',1,'data-item',2,'data-type',3],[],fOE,oNE,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,12,fOE,oNE,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
_(cPE,oRE)
return cPE
}
oLE.wxXCkey=2
_2z(z,6,xME,e,s,gg,oLE,'item','index','index')
}
else if(_oz(z,13,e,s,gg)){bKE.wxVkey=2
var oTE=_v()
_(bKE,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_mz(z,'view',['bindtap',16,'class',1,'data-item',2,'data-type',3],[],tWE,aVE,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,20,tWE,aVE,gg)){x1E.wxVkey=1
}
x1E.wxXCkey=1
_(eXE,oZE)
return eXE
}
oTE.wxXCkey=2
_2z(z,14,lUE,e,s,gg,oTE,'item','index','index')
}
else if(_oz(z,21,e,s,gg)){bKE.wxVkey=3
}
bKE.wxXCkey=1
_(r,eJE)
var aHE=_v()
_(r,aHE)
if(_oz(z,22,e,s,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/select-area/index.wxml'] = [$gwx5_XC_28, './package/pages/select-area/index.wxml'];else __wxAppCode__['package/pages/select-area/index.wxml'] = $gwx5_XC_28( './package/pages/select-area/index.wxml' );
	;__wxRoute = "package/pages/select-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/select-area/index.js";define("package/pages/select-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../requests/request")),n=s(require("../../../utils/debounce.js")),a=s(require("../../../service/location")),i=s(require("../../../service/user.js"));function s(e){return e&&e.__esModule?e:{default:e}}Page({data:{networkAwait:!0,networkFailed:!1,selectPopShow:!1,cityInfo:"",currentRegin:"jingnei",reginItems:[{key:"jingnei",value:"境内"},{key:"jingwai",value:"境外"}],keyWord:"",recommendList:[],jingNeiList:[],jingWaiList:[]},onLoad:function(e){var t=this;a.default.getArea().then((function(e){t.setData({cityInfo:JSON.parse(JSON.stringify(e))},(function(){t.loadRecommend()}))})).catch((function(e){console.error(e)}))},searchClick:function(e){var t=this,r=e.detail.value;this.setData({keyWord:r},(function(){t.__clearSearchTimer&&clearTimeout(t.__clearSearchTimer),t.__clearSearchTimer=setTimeout((function(){t.searchKey()}),300)}))},selectLocation:(0,n.default)((function(e){var t,r=e.currentTarget.dataset,n=r.type,a=r.item;"none"===n?t="":"recommend"===n?t={lbs_city:"",name:a.name,lbs_address:a.addr,lon:a.point.x,lat:a.point.y}:("jingnei"===n||"jingwai"===n)&&(t={lbs_city:a.city,name:a.name,lbs_address:"",lon:a.location?a.location.lng:0,lat:a.location?a.location.lat:0});var i=getCurrentPages();i[i.length-2].setData({selectLocation:t},(function(){wx.navigateBack()}))}),300),selectArea:(0,n.default)((function(){this.setData({selectPopShow:!0})}),300),selectRegin:(0,n.default)((function(e){var t=this,r=e.currentTarget.dataset.item,n=this.data.currentRegin;r.key!==n&&this.setData({currentRegin:r.key,jingNeiList:[],jingWaiList:[]},(function(){t.closePop(),t.searchKey()}))}),300),closePop:(0,n.default)((function(){this.setData({selectPopShow:!1})}),300),loadRecommend:function(){var n=this;return t(e().mark((function t(){var a,s,c,o,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.cityInfo,s=i.default.getUser(),e.prev=2,c={urltype:"recommend",uc_ticket:s&&s.session||"",location:"".concat(a.latitude||"39.914786",",").concat(a.longitude||"116.404036")},console.log(c),e.next=7,r.default.getTravelConfig({data:c});case 7:if(o=e.sent,console.log(o),0==o.returncode){e.next=11;break}throw o;case 11:u=o.result.result.pois,n.setData({recommendList:u,networkAwait:!1}),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(2),console.log(e.t0);case 18:case"end":return e.stop()}}),t,null,[[2,15]])})))()},searchKey:function(e){var t=this.data,r=t.keyWord,n=t.cityInfo,a=t.currentRegin;r?("jingnei"===a&&this.getNeiResult(n.cityname,r),"jingwai"===a&&this.getWaiResult(n.cityname,r)):console.log("没搜索词，不搜")},getNeiResult:function(n,a){var s=this;return t(e().mark((function t(){var c,o,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=i.default.getUser(),e.prev=1,e.next=4,r.default.getTravelConfig({data:{urltype:"search",uc_ticket:c.session||"",query:a,region:n}});case 4:if(0!==(o=e.sent).returncode){e.next=14;break}if(0!==o.result.status||!o.result.result.length){e.next=11;break}u=o.result.result,s.setData({jingNeiList:u}),e.next=12;break;case 11:throw o;case 12:e.next=15;break;case 14:throw o;case 15:e.next=20;break;case 17:e.prev=17,e.t0=e.catch(1),console.error("搜境内",e.t0);case 20:case"end":return e.stop()}}),t,null,[[1,17]])})))()},getWaiResult:function(n,a){var i=this;return t(e().mark((function t(){var s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.default.getTravelConfig({data:{urltype:"search2",query:a,region:n}});case 3:if(0!==(s=e.sent).returncode){e.next=13;break}if(0!==s.result.status||!s.result.results.length){e.next=10;break}c=s.result.results,i.setData({jingWaiList:c}),e.next=11;break;case 10:throw s;case 11:e.next=14;break;case 13:throw s;case 14:e.next=19;break;case 16:e.prev=16,e.t0=e.catch(0),console.error("搜境外",e.t0);case 19:case"end":return e.stop()}}),t,null,[[0,16]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/pages/select-area/index.js'});require("package/pages/select-area/index.js");$gwx5_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_29 || [];
function gz$gwx5_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'!'],[[7],[3,'pageEmpty']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_29=true;
var x=['./package/pages/select-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_29_1()
var f3E=_n('view')
_rz(z,f3E,'class',0,e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,1,e,s,gg)){c4E.wxVkey=1
}
else{c4E.wxVkey=2
var h5E=_n('page-empty')
_(c4E,h5E)
}
c4E.wxXCkey=1
c4E.wxXCkey=3
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/select-topic/index.wxml'] = [$gwx5_XC_29, './package/pages/select-topic/index.wxml'];else __wxAppCode__['package/pages/select-topic/index.wxml'] = $gwx5_XC_29( './package/pages/select-topic/index.wxml' );
	;__wxRoute = "package/pages/select-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/select-topic/index.js";define("package/pages/select-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../requests/request"))&&e.__esModule?e:{default:e};Page({data:{pageIndex:1,pageSize:20,pageEnd:!1,pageLoading:!0,pageEmpty:!1,topicList:[]},onLoad:function(e){this.getTopicList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){var e=this.data,t=e.pageEnd,a=e.pageLoading;t||a||this.getTopicList()},onShareAppMessage:function(){},getTopicList:function(e){var o=this;return n(t().mark((function e(){var n,r,s,p,c,u,g,d,l,f,h;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=o.data,r=n.pageIndex,s=n.pageSize,p=n.topicList,o.data.pageLoading=!0,o.setData({pageLoading:!0}),e.prev=3,c={pageIndex:r,pageSize:s,_appid:"minipro"},e.next=7,i.default.getTopicList({data:c});case 7:if(0==(u=e.sent).returncode){e.next=10;break}throw u;case 10:console.log(u),g=u.result,d=g.list,l=g.rowCount,d=d.map((function(e){var t=parseInt(e.pvCount)/1e4;return t>=1&&(e.pvCount=t.toFixed(1)+"w"),e})),f=[].concat(a(p),a(d)),h=f.length>=l,o.setData({topicList:f,pageIndex:h?r:r+1,pageEnd:h}),e.next=22;break;case 18:e.prev=18,e.t0=e.catch(3),console.log(e.t0),o.setData({topicList:[],pageEnd:!1,pageEmpty:!0});case 22:return e.prev=22,o.setData({pageLoading:!1}),e.finish(22);case 25:case"end":return e.stop()}}),e,null,[[3,18,22,25]])})))()},clickTopic:function(e){var t=e.currentTarget.dataset.item,a=getCurrentPages();a[a.length-2].setData({selectedTopic:t}),wx.navigateBack({delta:1})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/select-topic/index.js'});require("package/pages/select-topic/index.js");$gwx5_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_30 || [];
function gz$gwx5_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z([3,'#000000'])
Z(z[1])
Z([[6],[[7],[3,'navData']],[3,'theme']])
Z([[6],[[7],[3,'navData']],[3,'title']])
Z([3,'content-box'])
Z([[7],[3,'topicList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'memberInfo']])
Z(z[1])
Z([3,'addLike'])
Z(z[1])
Z([3,'fujin_huatijuhe_list_img_click'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'fujin_huatijuhe_list_click'])
Z([3,'fujin_huatijuhe_list_reply_click'])
Z([3,'fujin_huatijuhe_list_zan_click'])
Z([[2,'||'],[[2,'!'],[[7],[3,'loadingPageEnd']]],[[2,'!='],[[6],[[7],[3,'topicList']],[3,'length']],[1,0]]])
Z([[7],[3,'loadingPageEnd']])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_30=true;
var x=['./package/pages/topic-aggregation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_30_1()
var c7E=_n('view')
_rz(z,c7E,'class',0,e,s,gg)
var o8E=_mz(z,'app-navigation',['back',1,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(c7E,o8E)
var l9E=_n('view')
_rz(z,l9E,'class',7,e,s,gg)
var tAF=_v()
_(l9E,tAF)
var eBF=function(oDF,bCF,xEF,gg){
var fGF=_n('view')
var cHF=_mz(z,'article-author',['memberInfo',10,'unfollow',1],[],oDF,bCF,gg)
_(fGF,cHF)
var hIF=_mz(z,'topic-item',['bind:addLike',12,'hideTopicName',1,'imgEvent',2,'index',3,'item',4,'itemEvent',5,'replyEvent',6,'zanEvent',7],[],oDF,bCF,gg)
_(fGF,hIF)
_(xEF,fGF)
return xEF
}
tAF.wxXCkey=4
_2z(z,8,eBF,e,s,gg,tAF,'item','index','index')
var a0E=_v()
_(l9E,a0E)
if(_oz(z,20,e,s,gg)){a0E.wxVkey=1
var oJF=_n('app-load-more')
_rz(z,oJF,'loadEnd',21,e,s,gg)
_(a0E,oJF)
}
else{a0E.wxVkey=2
var cKF=_n('app-nodata')
_(a0E,cKF)
}
a0E.wxXCkey=1
a0E.wxXCkey=3
a0E.wxXCkey=3
_(c7E,l9E)
_(r,c7E)
var oLF=_mz(z,'app-user-login',['bind:success',22,'id',1],[],e,s,gg)
_(r,oLF)
var lMF=_n('app-privacy-setting')
_rz(z,lMF,'id',24,e,s,gg)
_(r,lMF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic-aggregation/index.wxml'] = [$gwx5_XC_30, './package/pages/topic-aggregation/index.wxml'];else __wxAppCode__['package/pages/topic-aggregation/index.wxml'] = $gwx5_XC_30( './package/pages/topic-aggregation/index.wxml' );
	;__wxRoute = "package/pages/topic-aggregation/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic-aggregation/index.js";define("package/pages/topic-aggregation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../utils/ImageCommon.js"),r=require("../../../service/like.js"),o=require("../../../requests/request"),s=require("../../../utils/util.js"),c=require("../../../service/user.js");Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,narBarTheme:"",navigationHidden:!1,navData:{background:"transparent",theme:"white",title:""},bufferShow:!1,topicInfo:{},lastId:0,topicList:[],loadingPageEnd:!1,loading:!1},onLoad:function(t){t=s.handleParameters(t),getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_nearby_topic_list_pv"),this.data.id=t.id,this.getInfo(),this.getList()},onShareAppMessage:function(t){if("button"===t.from&&t.target&&t.target.dataset&&t.target.dataset.share)return getApp().globalShareAction(t.target.dataset.share);var e=this.data.topicInfo;return{title:e.name||"汽车之家",path:"/package/pages/topic-aggregation/index?id=".concat(e.id),imageUrl:e.backgroundImg}},onShow:function(){this.data.syncLike&&this.asyncLikeState()},onReachBottom:function(t){this.data.loading||this.data.loadingPageEnd||(this.data.loading=!0,this.getList())},onPageScroll:function(t){t.scrollTop>120?this.setData({"navData.background":"#FFFFFF","navData.theme":"black","navData.title":this.data.topicInfo.name}):this.setData({"navData.background":"transparent","navData.theme":"white","navData.title":""})},asyncLikeState:function(){var t=this;return n(e().mark((function n(){var i,o,s,c,u,d,l,p,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data,o=i.topicList,s=i.syncLike,c=o.map((function(t){return t.id})),u=c.indexOf(s.id),o[u].status!=s.state){e.next=5;break}return e.abrupt("return");case 5:if(d=s.state){e.next=12;break}return e.next=9,(0,r.dislikeAction)({bizId:o[u].id,bizType:o[u].type});case 9:e.sent,e.next=15;break;case 12:return e.next=14,(0,r.likeAction)({bizId:o[u].id,bizType:o[u].type});case 14:e.sent;case 15:l="topicList[".concat(u,"].status"),p="topicList[".concat(u,"].likecount"),g=d?o[u].likecount+1:o[u].likecount-1,t.setData(a(a({},l,d),p,g));case 19:case"end":return e.stop()}}),n)})))()},getInfo:function(){var t=this;o.getAppTopicInfo({data:{_appid:"app",id:this.data.id}}).then((function(e){if(0==e.returncode){var a=e.result;a.pvCount=s.handelViewCount(a.pvCount),a.publishCount=s.handelViewCount(a.publishCount),t.setData({topicInfo:a})}}))},onPullDownRefresh:function(){this.data.lastId=0,this.data.topicList=[],this.data.loadingPageEnd=!1,this.getList(),wx.stopPullDownRefresh()},getList:function(){var e=this;o.getAdventureListByLastId({data:{_appid:"app",topicId:this.data.id,pageSize:5,lastId:this.data.lastId}}).then((function(a){if(e.data.loading=!1,0==a.returncode&&a.result){var n=a.result.list,o=0;n.forEach((function(t){if(t.content){var e=JSON.parse(t.content);try{e.imgs.length&&e.imgs.forEach((function(t,e,a){1===a.length?t.imgUrlVal=i.ImageCommon.ConvartImage(t.imgUrl,"1200x0_q100_c46_"):t.imgUrlVal=i.ImageCommon.ConvartImage(t.imgUrl,"600x0_q100_c43_")}))}catch(t){}t.content=e}else t.content={text:"",imgs:[]};t.replycount=t.replyCount?t.replyCount.replycount:0,t.likecount=t.prisedListCount?t.prisedListCount.count:0})),n=n.map((function(e){return t(t({},function(e){e.likecount=parseInt(e.likecount||0);var a=(0,r.likeQueryStatus)({bizId:e.id,bizType:e.type});return t(t({},e),{},{status:a,count:a?e.likecount+1:e.likecount})}(e)),{},{memberInfo:{identityType:"",publishtime:"".concat(e.friendlyTime).concat(e.ownerCar?"/"+e.ownerCar+"车主":""),memberId:e.memberId,avatar:e.headImage,nickname:e.memberName},shareInfo:{title:e.content.text,path:"/package/pages/topic-detail/index?id=".concat(e.id),imageUrl:e.content.imgs.length?e.content.imgs[0].imgUrl:""}})})),(n=e.data.topicList.concat(n)).length&&(o=n[n.length-1].snowflakeId),e.setData({loadingPageEnd:!a.result.isLoadMore,topicList:n,lastId:o})}else e.setData({loadingPageEnd:!0})}))},isLogin:function(){var t=c.getUser();return!(!t||2==t.userstate)||(c.authorizelogin(),!1)},addLike:function(t){var a=this;return n(e().mark((function n(){var i,o,s,u,d,l,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.detail,o=i.objectid,s=i.bizType,u=i.index,d=a.data.topicList,!(p=d[u].status)){e.next=9;break}return e.next=6,(0,r.dislikeAction)({bizId:o,bizType:s});case 6:l=e.sent,e.next=12;break;case 9:return e.next=11,(0,r.likeAction)({bizId:o,bizType:s});case 11:l=e.sent;case 12:if("toLogin"!==l){e.next=15;break}return c.appLogin({statArgv:{source:8}}),e.abrupt("return");case 15:return d[u].status=!p,d[u].likecount=p?d[u].likecount-1:d[u].likecount+1,a.setData({topicList:d}),e.abrupt("return");case 19:case"end":return e.stop()}}),n)})))()}});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic-aggregation/index.js'});require("package/pages/topic-aggregation/index.js");$gwx5_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_31 || [];
function gz$gwx5_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z([3,'customNavHeightClick'])
Z([3,'car'])
Z(z[1])
Z([1,false])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[6],[[7],[3,'info']],[3,'memberInfo']]],[[6],[[6],[[7],[3,'info']],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([[2,'!='],[[7],[3,'userId']],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([[7],[3,'memberInfo']])
Z(z[1])
Z([3,'head'])
Z(z[10])
Z(z[11])
Z(z[1])
Z([3,'contant-box'])
Z([[6],[[7],[3,'info']],[3,'topicName']])
Z([[6],[[7],[3,'info']],[3,'address']])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'content']],[3,'imgs']],[3,'length']])
Z(z[1])
Z([3,'reply-cnt'])
Z([3,'reply'])
Z([3,'reply__tab'])
Z([a,[3,'top:'],[[7],[3,'navigationBarHeight']],[3,'px']])
Z([[7],[3,'current']])
Z([3,'tabNavTap'])
Z([3,'#111E36'])
Z([[7],[3,'tabs']])
Z(z[6])
Z([[7],[3,'showReplyFilterList']])
Z([3,'reply-list'])
Z([[2,'||'],[[2,'!'],[[7],[3,'replyEmpty']]],[[2,'!='],[[6],[[7],[3,'replyList']],[3,'length']],[1,0]]])
Z([[7],[3,'replyList']])
Z([3,'index'])
Z([[7],[3,'id']])
Z([3,'likeReply'])
Z([3,'commentClick'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([1,38])
Z([3,'暂无评论'])
Z([[7],[3,'replyShow']])
Z([3,'38'])
Z([3,'closereply'])
Z([3,'reloadreply'])
Z([[7],[3,'chejiahaotypeId']])
Z([[2,'!'],[[2,'!'],[[7],[3,'replyFocus']]]])
Z(z[36])
Z([3,'2'])
Z([[7],[3,'replierName']])
Z([[7],[3,'rPlaceholder']])
Z([[7],[3,'replyContent']])
Z([[7],[3,'replyId']])
Z([[6],[[7],[3,'videoInfo']],[3,'title']])
Z(z[38])
Z([3,'commentFixClick'])
Z([3,'dislikeClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z([[7],[3,'objectid']])
Z([3,'新鲜事详情'])
Z(z[6])
Z([[7],[3,'commentCount']])
Z([3,'700094'])
Z(z[1])
Z([[6],[[7],[3,'info']],[3,'status']])
Z(z[6])
Z([3,'topic-news'])
Z([3,'submitClick'])
Z([3,'commentInputBox'])
Z(z[31])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_31=true;
var x=['./package/pages/topic-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_31_1()
var ePF=_n('view')
_rz(z,ePF,'class',0,e,s,gg)
var xSF=_mz(z,'app-navigation',['back',1,'background',1,'bind:custom',2,'from',3,'home',4,'share',5],[],e,s,gg)
var oTF=_v()
_(xSF,oTF)
if(_oz(z,7,e,s,gg)){oTF.wxVkey=1
var fUF=_mz(z,'view',['class',8,'slot',1],[],e,s,gg)
var cVF=_mz(z,'article-author',['nav',-1,'follow',10,'memberInfo',1,'unfollow',2],[],e,s,gg)
_(fUF,cVF)
_(oTF,fUF)
}
else{oTF.wxVkey=2
}
oTF.wxXCkey=1
oTF.wxXCkey=3
_(ePF,xSF)
var hWF=_n('view')
_rz(z,hWF,'id',13,e,s,gg)
var cYF=_mz(z,'article-author',['follow',14,'memberInfo',1,'unfollow',2],[],e,s,gg)
_(hWF,cYF)
var oZF=_n('view')
_rz(z,oZF,'class',17,e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,18,e,s,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(oZF,a2F)
if(_oz(z,19,e,s,gg)){a2F.wxVkey=1
}
l1F.wxXCkey=1
a2F.wxXCkey=1
_(hWF,oZF)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,20,e,s,gg)){oXF.wxVkey=1
}
oXF.wxXCkey=1
_(ePF,hWF)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,21,e,s,gg)){bQF.wxVkey=1
var t3F=_mz(z,'view',['class',22,'id',1],[],e,s,gg)
var e4F=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
var o6F=_mz(z,'app-tab-list',['slide',-1,'activeTab',26,'bind:switch',1,'tabActiveTextColor',2,'tabs',3,'underline',4],[],e,s,gg)
_(e4F,o6F)
var b5F=_v()
_(e4F,b5F)
if(_oz(z,31,e,s,gg)){b5F.wxVkey=1
}
b5F.wxXCkey=1
_(t3F,e4F)
var x7F=_n('view')
_rz(z,x7F,'class',32,e,s,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,33,e,s,gg)){o8F.wxVkey=1
var f9F=_v()
_(o8F,f9F)
var c0F=function(oBG,hAG,cCG,gg){
var lEG=_mz(z,'reply-item',['adventureId',36,'bind:likeReply',1,'bind:reply',2,'index',3,'item',4,'type',5],[],oBG,hAG,gg)
_(cCG,lEG)
return cCG
}
f9F.wxXCkey=4
_2z(z,34,c0F,e,s,gg,f9F,'item','index','index')
}
else{o8F.wxVkey=2
var aFG=_n('list-empty')
_rz(z,aFG,'text',42,e,s,gg)
_(o8F,aFG)
}
o8F.wxXCkey=1
o8F.wxXCkey=3
o8F.wxXCkey=3
_(t3F,x7F)
_(bQF,t3F)
}
var oRF=_v()
_(ePF,oRF)
if(_oz(z,43,e,s,gg)){oRF.wxVkey=1
var tGG=_mz(z,'reply',['appid',44,'bind:closereply',1,'bind:reloadreply',2,'chejiahaotype',3,'focus',4,'objectId',5,'objectType',6,'rMemberName',7,'rPlaceholder',8,'replyContent',9,'replyId',10,'title',11],[],e,s,gg)
_(oRF,tGG)
}
var eHG=_mz(z,'interactive-fixed',['comment',-1,'bind:comment',56,'bind:commentFix',1,'bind:dislike',2,'bind:like',3,'bind:share',4,'bizId',5,'bizType',6,'collect',7,'commentCount',8,'dataType',9,'dislike',10,'likeStatus',11,'share',12,'theme',13],[],e,s,gg)
_(ePF,eHG)
bQF.wxXCkey=1
bQF.wxXCkey=3
oRF.wxXCkey=1
oRF.wxXCkey=3
_(r,ePF)
var bIG=_mz(z,'comment-input-box',['bind:submit',70,'id',1],[],e,s,gg)
_(r,bIG)
var tOF=_v()
_(r,tOF)
if(_oz(z,72,e,s,gg)){tOF.wxVkey=1
}
var oJG=_mz(z,'app-user-login',['bind:success',73,'id',1],[],e,s,gg)
_(r,oJG)
var xKG=_n('app-privacy-setting')
_rz(z,xKG,'id',75,e,s,gg)
_(r,xKG)
tOF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic-detail/index.wxml'] = [$gwx5_XC_31, './package/pages/topic-detail/index.wxml'];else __wxAppCode__['package/pages/topic-detail/index.wxml'] = $gwx5_XC_31( './package/pages/topic-detail/index.wxml' );
	;__wxRoute = "package/pages/topic-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic-detail/index.js";define("package/pages/topic-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../service/user.js"))&&e.__esModule?e:{default:e},o=require("./data"),s=require("../../../service/like.js");var l,c=require("../../../requests/request"),u=require("../../../utils/util.js"),p=getApp().globalData,d=p.isIphoneX,h=p.navigationBarHeight;function m(e){var t=e.map((function(e){return{replyId:e.ReplyId,content:e.RContent,userId:e.RMemberId,userName:e.RMemberName,avatar:e.RUserHeaderImage,replayDate:e.replydate,liked:e.RStatus,replyUpCount:e.RUp,quote:e.Quote}})),n=[];return t.map((function(e){return e.quote?(n.push(e),!1):e})).filter((function(e){return e})).map((function(e){return a(a({},e),{},{quote:n.filter((function(t){return t.quote.ReplyId==e.replyId}))})}))}Page({data:{tabs:o.tabs,current:"all",isIphoneX:d,navigationBarHeight:h,info:{},nextReplyId:0,replyList:[],replyEmpty:!1,replyShow:!1,replyId:0,navSlotShow:!1,navData:{theme:"white",background:"transparent",showAuthor:!1},showReplyFilterList:!1,replyFilterIndex:1,commentCount:"0",otherInfo:{},pageIndex:1,pageSize:10,replyListAll:[],memberInfo:{},pageScrollState:!1},onLoad:function(e){var t=this;e=u.handleParameters(e),getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_nearby_topic_detail_pv");var a=i.default.getUser();this.setData({userId:a?a.userid:0,id:e.id},(function(){t.getInfo()}))},onShareAppMessage:function(e){var t,a=this.data.info||{};return a.content&&a.content.imgs.length&&(t=a.content.imgs[0].imgUrl),getApp().globalShareAction({title:a.text||"汽车之家",path:"/package/pages/topic-detail/index?id=".concat(this.data.id),imageUrl:t})},onPageScroll:function(e){e.scrollTop;var t=this.data,a=t.navSlotShow,n=t.navData.theme,r=0;try{r=e.scrollTop}catch(e){}r>20&&"white"===n&&this.setData({"navData.background":"#FFFFFF","navData.theme":"black"}),r<=20&&"black"===n&&this.setData({"navData.background":"transparent","navData.theme":"white"}),r>140&&!a&&this.setData({navSlotShow:!0}),r<=140&&a&&this.setData({navSlotShow:!1})},onUnload:function(){var e=getCurrentPages();e[e.length-2].data.syncLike={state:this.data.info.status,id:this.data.info.id}},loginSuccessClick:function(e){var t=i.default.getUser();this.setData({userId:t?t.userid:0})},onReachBottom:function(e){var t=this.data.pageIndex;this.data.replyEnd||(this.data.pageIndex=t+1,this.getReplyList())},commentClick:function(e){e.detail?this.data.otherInfo=e.detail:this.data.otherInfo={},this.__commentBox=this.selectComponent("#commentInputBox"),this.__commentBox.showClick()},submitClick:(l=r(n().mark((function e(t){var a,r,o,s,l,u,p=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("这是输入的内容：",t.detail),i.default.isLogin()){e.next=5;break}return this.__commentBox.hideClick(),i.default.appLogin({statArgv:{source:8}}),e.abrupt("return");case 5:if(0!=t.detail.length){e.next=8;break}return wx.showToast({title:"输入的评论不能为空!",icon:"none"}),e.abrupt("return");case 8:return a=this.data,r=a.info.id,o=a.otherInfo,e.prev=9,s=i.default.getUser(),l={_nosignparams:"_appid,_v",uc_ticket:s.session,currentMemberId:s.userid,adventureId:r,replyContent:"".concat(t.detail.replace(/[+]/g,"%2b")),_appid:"minipro",autohomeua:getApp().globalData.autohomeua},o.replyId&&(l.targetReplyId=o.replyId),o.userId&&(l.targetMemberId=o.userId),e.next=16,c.publishNewsReview({data:l});case 16:if(0==(u=e.sent).returncode){e.next=19;break}throw u.message;case 19:wx.showLoading({title:"加载中"}),setTimeout((function(){wx.hideLoading(),wx.showToast({title:"评论成功",icon:"none"}),p.virtualComment(l,t.detail,u.result.ReplyId)}),2e3),e.next=27;break;case 23:e.prev=23,e.t0=e.catch(9),console.log(e.t0),wx.showToast({title:e.t0,icon:"none"});case 27:this.__commentBox.hideClick();case 28:case"end":return e.stop()}}),e,this,[[9,23]])}))),function(e){return l.apply(this,arguments)}),virtualComment:function(e,t,a){var n=this.data.replyListAll,r=i.default.getUser(),o={userId:r.userid,avatar:r.headimage,userName:r.nickname,content:t,quote:[],replayDate:"刚刚",replyId:a,replyUpCount:0,liked:0};if(e.targetReplyId){var s=n.map((function(e){return e.replyId})).indexOf(e.targetReplyId);n[s].quote.push(o)}else n.push(o);this.setData({replyList:n})},controlShowList:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];this.setData({replyList:a,pageIndex:t},(function(){e.getReplyList()}))},getInfo:function(){var e=this,t=i.default.getUser(),n={_appid:"app",adventureId:this.data.id,currentMemberId:0};t&&(n.ucTicket=t.session,n.currentMemberId=t.userid),c.getAdventureInfo({data:n}).then((function(t){if(0==t.returncode){var n=t.result;e.getReplyList(),n.content?(n.content=JSON.parse(n.content),n.content.imgs=(n.content.imgs||[]).map((function(e){return a(a({},e),{},{imgUrl:e.imgUrl.replace("/autohomecar__","/1200x0_autohomecar__")})}))):n.content={text:"",imgs:[]},n=a(a({},function(e){e.likecount=parseInt(e.likecount||0);var t=(0,s.likeQueryStatus)({bizId:e.id,bizType:e.type});return a(a({},e),{},{status:t,count:t?e.likecount+1:e.likecount})}(r=n)),{},{memberInfo:{identityType:"",publishtime:"".concat(r.friendlyTime).concat(r.ownerCar?"/"+r.ownerCar+"车主":""),memberId:r.memberId,avatar:r.headImage,nickname:r.memberName}}),e.setData({info:n,memberInfo:n.memberInfo})}var r}))},getReplyList:function(){var e=this;return r(n().mark((function t(){var a,r,i,o,s,l,u,p,d;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.id,i=a.pageIndex,o=a.pageSize,s=a.replyFilterIndex,t.prev=1,l={count:o,page:i,id:r,appid:38,datatype:"json",order:s},t.next=5,c.getReplyCommentList({data:l});case 5:if(0!=(u=t.sent).commentlist.length||1!=i){t.next=8;break}throw u;case 8:p=u.commentlist.length<o,d=m(u.commentlist)||[],d=e.data.replyList.concat(d),e.setData({commentCount:u.commentcount,replyList:d,replyListAll:d,replyEnd:p,replyEmpty:0==d.length}),t.next=17;break;case 14:t.prev=14,t.t0=t.catch(1),e.setData({replyEmpty:!0});case 17:case"end":return t.stop()}}),t,null,[[1,14]])})))()},likeReply:function(e){var t=e.detail,a=t.index,n=(t.replyId,t.state),r=this.data.replyList;r[a].liked=!n,r[a].replyUpCount=n?r[a].replyUpCount-1:r[a].replyUpCount+1,this.setData({replyList:r})},collectionClick:function(e){var t=this.data.collectionStatus;e.detail;this.setData({collectionStatus:!t})},isLogin:function(){var e=i.default.getUser();return!(!e||2==e.userstate)||(i.default.authorizelogin(),!1)},replyTap:function(e){var t=this;this.isLogin()&&this.setData({replyId:0,replyContent:"",replierName:"",rPlaceholder:"说点什么吧...",replyShow:!0},(function(){t.setData({replyFocus:!0})}))},closereply:function(){this.setData({replyShow:!1})},reloadreply:function(e){var t=e.detail.result;this.data.commentList=[],this.data.nextReplyId=0;var a={replierName:t.RMemberName,replyContent:t.RContent,replyContent_encoded:"",replyId:t.ReplyId,replyTime:t.replydate,replyUpCount:0,replierAvatar:t.RUserHeaderImage},n=this.data.replyList;n.unshift(a),this.setData({replyList:n,replyEmpty:!1})},topicTap:function(){var e=this.data.info.topicId;wx.navigateTo({url:"/package/pages/topic-aggregation/index?id=".concat(e)})},clickImg:function(e){var t=e.currentTarget.dataset.url,a=this.data.info.content.imgs.map((function(e){return e.imgUrl}));wx.previewImage({urls:a,current:t})},clickReplyFilter:function(e){var t=this;this.data.replyEmpty||this.setData({showReplyFilterList:!this.data.showReplyFilterList},(function(){t.data.showReplyFilterList&&t.setPageScrollTo()}))},likeClick:function(e){var t=this;return r(n().mark((function e(){var a,r,o,l,c,u,p;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.data,r=a.info,o=r.id,l=r.type,c=a.info,!(u=c.status)){e.next=8;break}return e.next=5,(0,s.dislikeAction)({bizId:o,bizType:l});case 5:p=e.sent,e.next=11;break;case 8:return e.next=10,(0,s.likeAction)({bizId:o,bizType:l});case 10:p=e.sent;case 11:if("toLogin"!==p){e.next=14;break}return i.default.appLogin({statArgv:{source:8}}),e.abrupt("return");case 14:c.status=!u,c.likecount=u?c.likecount-1:c.likecount+1,t.setData({info:c});case 17:case"end":return e.stop()}}),e)})))()},dislikeClick:function(e){var t=this;return r(n().mark((function e(){var a,r,o,l,c,u,p;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.data,r=a.info,o=r.id,l=r.type,c=a.info,!(u=c.status)){e.next=8;break}return e.next=5,(0,s.dislikeAction)({bizId:o,bizType:l});case 5:p=e.sent,e.next=11;break;case 8:return e.next=10,(0,s.likeAction)({bizId:o,bizType:l});case 10:p=e.sent;case 11:if("toLogin"!==p){e.next=14;break}return i.default.appLogin({statArgv:{source:8}}),e.abrupt("return");case 14:c.status=!u,c.likecount=u?c.likecount-1:c.likecount+1,t.setData({info:c});case 17:case"end":return e.stop()}}),e)})))()},clickFilterItem:function(e){var t=this,a=e.currentTarget.dataset.index;this.setData({replyFilterIndex:a},(function(){t.controlShowList()})),this.closeReplyFilter()},tabNavTap:function(e){var t=e.detail.current,a=this.data,n=a.memberInfo,r=a.replyList,i=a.replyListAll;this.data.current=t;var o=[];o="all"==t?i:r.filter((function(e){return e.userId==n.memberId})),this.setData({replyList:o,replyEmpty:o&&0==o.length||!1})},closeReplyFilter:function(e){this.setData({showReplyFilterList:!1})},commentFixClick:function(){this.data.pageScrollState?(this.data.pageScrollState=!1,wx.pageScrollTo({duration:0,scrollTop:0})):(this.data.pageScrollState=!0,this.setPageScrollTo())},setPageScrollTo:function(e){var a=wx.createSelectorQuery().in(this);a.select("#head").boundingClientRect(),a.exec((function(e){var a=t(e,1)[0];a&&a.height&&wx.pageScrollTo({duration:0,scrollTop:a.height+h})}))},overlayMove:function(e){this.data.showReplyFilterList&&this.closeReplyFilter()}});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic-detail/index.js'});require("package/pages/topic-detail/index.js");$gwx5_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_32 || [];
function gz$gwx5_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'transparent'])
Z(z[0])
Z([3,'发布新鲜事'])
Z([3,'chooseTopic'])
Z([3,'topic__select__box'])
Z([[2,'!'],[[7],[3,'selectedTopic']]])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_32=true;
var x=['./package/pages/topic-publish/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_32_1()
var fMG=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,fMG)
var cNG=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,6,e,s,gg)){hOG.wxVkey=1
}
hOG.wxXCkey=1
_(r,cNG)
var oPG=_mz(z,'app-user-login',['bind:success',7,'id',1],[],e,s,gg)
_(r,oPG)
var cQG=_n('app-privacy-setting')
_rz(z,cQG,'id',9,e,s,gg)
_(r,cQG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic-publish/index.wxml'] = [$gwx5_XC_32, './package/pages/topic-publish/index.wxml'];else __wxAppCode__['package/pages/topic-publish/index.wxml'] = $gwx5_XC_32( './package/pages/topic-publish/index.wxml' );
	;__wxRoute = "package/pages/topic-publish/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic-publish/index.js";define("package/pages/topic-publish/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../../requests/request")),a=r(require("../../../service/user"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{content:"",contentQuantity:0,cityInfo:{name:"添加地点",lon:"",lat:""},revealImages:[],selectedTopic:null},onLoad:function(e){},onReady:function(){},onShow:function(){var e=this.data.selectLocation;e&&e.name&&this.setData({cityInfo:e})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},inputContent:function(e){var t=e.detail,n=t.cursor,a=t.value;this.data.content=a,this.setData({contentQuantity:n})},uploadImages:function(n){var a=this;return t(e().mark((function t(){var r,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.showLoading({title:"上传中…"}),r=a.data.revealImages,i=r.map((function(e){return n&&n.imgUrl?e:a.uploadImg(e.tempUrl)})),Promise.all(i).then((function(e){a.setData({revealImages:e.filter((function(e){return e}))},(function(){wx.hideLoading({fail:function(e){}})})),a.data.revealImages=e.filter((function(e){return e}))}));case 4:case"end":return e.stop()}}),t)})))()},uploadImg:function(a){return t(e().mark((function t(){var r,i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.uploadImage({data:{img:a}});case 3:if(0!==(r=e.sent).returncode||!r.result.length){e.next=10;break}return i=r.result[0],o={tempUrl:a,imgUrl:i.url,imgWidth:i.width,imgHeight:i.height},e.abrupt("return",o);case 10:throw r;case 11:e.next=18;break;case 13:return e.prev=13,e.t0=e.catch(0),console.log(e.t0),wx.showToast({title:e.t0.message,duration:1e3,icon:"none"}),e.abrupt("return",!1);case 18:case"end":return e.stop()}}),t,null,[[0,13]])})))()},chooseImg:function(e){var t=e.currentTarget.dataset.url,n=this.data.revealImages;wx.previewImage({current:t,urls:n.map((function(e){return e.tempUrl}))})},clickDelImg:function(e){var t=e.currentTarget.dataset.index,n=this.data.revealImages;n.splice(t,1),this.setData({revealImages:n})},chooseTopic:function(e){a.default.getUser()?wx.navigateTo({url:"/package/pages/select-topic/index"}):a.default.appLogin({statArgv:{source:0}})},chooseCity:function(e){a.default.getUser()?wx.navigateTo({url:"/package/pages/select-area/index"}):a.default.appLogin({statArgv:{source:0}})},clickPublish:function(r){var i=this;return t(e().mark((function t(){var r,o,s,u,c,l,g,d,f,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=a.default.getUser()){e.next=4;break}return a.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 4:if(o=i.data,s=o.content,u=o.revealImages,c=o.cityInfo,l=o.selectedTopic,e.prev=5,!((g=u.map((function(e){return{imgUrl:e.imgUrl,imgWidth:e.imgWidth,imgHeight:e.imgHeight}}))).length<1)){e.next=10;break}return wx.showToast({title:"请选择新鲜事图片",icon:"none"}),e.abrupt("return");case 10:return d={text:s,imgs:g},d=JSON.stringify(d),f={uc_ticket:r.session,_appid:"minipro",lon:c.lon,lat:c.lat,device:"",seriesId:"",topicId:l?l.id:"",type:"1",content:d},console.log(f),e.next=16,n.default.publishNewThing({data:f});case 16:if(p=e.sent,console.log(p),0==p.returncode){e.next=20;break}throw p;case 20:wx.showToast({title:"发布成功",duration:1e3}),setTimeout((function(){wx.navigateBack({delta:1})}),1e3),e.next=28;break;case 24:e.prev=24,e.t0=e.catch(5),wx.showToast({title:e.t0.message,icon:"none",duration:2e3}),console.log(e.t0);case 28:case"end":return e.stop()}}),t,null,[[5,24]])})))()},clickTopicDel:function(e){this.setData({selectedTopic:null})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic-publish/index.js'});require("package/pages/topic-publish/index.js");$gwx5_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_33 || [];
function gz$gwx5_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([1,true])
Z([3,'最新评论'])
Z([[2,'!'],[[7],[3,'isEmpty']]])
Z([[2,'>'],[[6],[[7],[3,'replyList']],[3,'length']],[1,0]])
Z([[7],[3,'replyList']])
Z([3,'index'])
Z([[7],[3,'id']])
Z([3,'likeReply'])
Z([3,'commentClick'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([1,38])
Z([3,'暂无评论'])
Z(z[9])
Z([3,'commentFixClick'])
Z([3,'dislikeClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z([[7],[3,'objectid']])
Z([3,'新鲜事详情'])
Z([1,false])
Z([[7],[3,'commentCount']])
Z([3,'700094'])
Z(z[1])
Z([[6],[[7],[3,'info']],[3,'status']])
Z(z[21])
Z([3,'topic-news'])
Z([[7],[3,'replyShow']])
Z([3,'38'])
Z([3,'closereply'])
Z([3,'reloadreply'])
Z([[7],[3,'chejiahaotypeId']])
Z([[2,'!'],[[2,'!'],[[7],[3,'replyFocus']]]])
Z(z[7])
Z([3,'2'])
Z([[7],[3,'replierName']])
Z([[7],[3,'rPlaceholder']])
Z([[7],[3,'replyContent']])
Z([[7],[3,'replyId']])
Z([[6],[[7],[3,'videoInfo']],[3,'title']])
Z([3,'submitClick'])
Z([3,'commentInputBox'])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_33=true;
var x=['./package/pages/topic-reply/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_33_1()
var lSG=_n('view')
_rz(z,lSG,'class',0,e,s,gg)
var eVG=_mz(z,'app-navigation',['back',1,'title',1],[],e,s,gg)
_(lSG,eVG)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,3,e,s,gg)){aTG.wxVkey=1
var bWG=_v()
_(aTG,bWG)
if(_oz(z,4,e,s,gg)){bWG.wxVkey=1
var oXG=_v()
_(bWG,oXG)
var xYG=function(f1G,oZG,c2G,gg){
var o4G=_mz(z,'reply-item',['adventureId',7,'bind:likeReply',1,'bind:reply',2,'index',3,'item',4,'type',5],[],f1G,oZG,gg)
_(c2G,o4G)
return c2G
}
oXG.wxXCkey=4
_2z(z,5,xYG,e,s,gg,oXG,'item','index','index')
}
bWG.wxXCkey=1
bWG.wxXCkey=3
}
else{aTG.wxVkey=2
var c5G=_n('list-empty')
_rz(z,c5G,'text',13,e,s,gg)
_(aTG,c5G)
}
var o6G=_mz(z,'interactive-fixed',['comment',-1,'bind:comment',14,'bind:commentFix',1,'bind:dislike',2,'bind:like',3,'bind:share',4,'bizId',5,'bizType',6,'collect',7,'commentCount',8,'dataType',9,'dislike',10,'likeStatus',11,'share',12,'theme',13],[],e,s,gg)
_(lSG,o6G)
var tUG=_v()
_(lSG,tUG)
if(_oz(z,28,e,s,gg)){tUG.wxVkey=1
var l7G=_mz(z,'reply',['appid',29,'bind:closereply',1,'bind:reloadreply',2,'chejiahaotype',3,'focus',4,'objectId',5,'objectType',6,'rMemberName',7,'rPlaceholder',8,'replyContent',9,'replyId',10,'title',11],[],e,s,gg)
_(tUG,l7G)
}
aTG.wxXCkey=1
aTG.wxXCkey=3
aTG.wxXCkey=3
tUG.wxXCkey=1
tUG.wxXCkey=3
_(r,lSG)
var a8G=_mz(z,'comment-input-box',['bind:submit',41,'id',1],[],e,s,gg)
_(r,a8G)
var t9G=_mz(z,'app-user-login',['bind:userinfo',43,'id',1],[],e,s,gg)
_(r,t9G)
var e0G=_n('app-privacy-setting')
_rz(z,e0G,'id',45,e,s,gg)
_(r,e0G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic-reply/index.wxml'] = [$gwx5_XC_33, './package/pages/topic-reply/index.wxml'];else __wxAppCode__['package/pages/topic-reply/index.wxml'] = $gwx5_XC_33( './package/pages/topic-reply/index.wxml' );
	;__wxRoute = "package/pages/topic-reply/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic-reply/index.js";define("package/pages/topic-reply/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../service/like.js"),i=require("../../../requests/request"),o=require("../../../utils/util.js"),s=require("../../../service/user.js");function u(e){var n=e.map((function(e){return{replyId:e.ReplyId,content:e.RContent,userId:e.RMemberId,userName:e.RMemberName,avatar:e.RUserHeaderImage,replayDate:e.replydate,liked:e.RStatus,replyUpCount:e.RUp,quote:e.Quote}})),r=[],a=n.map((function(e){return e.quote?(r.push(e),!1):e})).filter((function(e){return e}));console.log(r);var i=a.map((function(e){return t(t({},e),{},{quote:r.filter((function(t){return t.quote.ReplyId==e.replyId}))})}));return console.log(i),i}Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,nextReplyId:0,replyList:[],replyShow:!1,replyId:0,pageIndex:1,pageSize:10,isEmpty:!1,info:"",commentCount:0},onLoad:function(e){var t=this;e=o.handleParameters(e),getApp().ah_stat().Page.init(),this.setData({id:e.id},(function(){t.getReplyList(),t.getInfo()}))},onUnload:function(){var e=getCurrentPages();e[e.length-2].data.syncLike={state:this.data.info.status,id:this.data.info.id}},onShareAppMessage:function(e){var t,n=this.data.info||{};return n.content&&n.content.imgs.length&&(t=n.content.imgs[0].imgUrl),getApp().globalShareAction({title:n.text||"汽车之家",path:"/package/pages/topic-detail/index?id=".concat(this.data.id),imageUrl:t})},onReachBottom:function(e){var t=this.data.pageIndex;this.data.replyEnd||(this.data.pageIndex=t+1,this.getReplyList())},getInfo:function(){var e=this,n=s.getUser(),r={_appid:"app",adventureId:this.data.id,currentMemberId:0};n&&(r.ucTicket=n.session,r.currentMemberId=n.userid),i.getAdventureInfo({data:r}).then((function(n){if(0==n.returncode){var r=n.result;r.content?r.content=JSON.parse(r.content):r.content={text:"",imgs:[]},r=t(t({},function(e){e.likecount=parseInt(e.likecount||0);var n=(0,a.likeQueryStatus)({bizId:e.id,bizType:e.type});return t(t({},e),{},{status:n,count:n?e.likecount+1:e.likecount})}(i=r)),{},{memberInfo:{identityType:"",publishtime:"".concat(i.friendlyTime,"/").concat(i.ownerCar),memberId:i.memberId,avatar:i.headImage,nickname:i.memberName}}),e.setData({info:r})}var i}))},likeClick:function(){var e=this;return r(n().mark((function t(){var r,i,o,u,c;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,i=r.info,o=i.id,u=i.type,c=r.info,s.isLogin()){t.next=5;break}return e.selectComponent("#loginBox").getUserInfo(),t.abrupt("return");case 5:if(!c.status){t.next=7;break}return t.abrupt("return");case 7:return t.next=9,(0,a.likeAction)({bizId:o,bizType:u});case 9:if("toLogin"!==t.sent){t.next=12;break}return t.abrupt("return");case 12:return c.status=!0,c.likecount=c.likecount+1,e.setData({info:c}),t.abrupt("return");case 16:case"end":return t.stop()}}),t)})))()},dislikeClick:function(e){var t=this;return r(n().mark((function e(){var r,i,o,u,c,l,p;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.data,i=r.info,o=i.id,u=i.type,c=r.info,l=c.status,console.log(l),!l){e.next=9;break}return e.next=6,(0,a.dislikeAction)({bizId:o,bizType:u});case 6:p=e.sent,e.next=12;break;case 9:return e.next=11,(0,a.likeAction)({bizId:o,bizType:u});case 11:p=e.sent;case 12:if("toLogin"!==p){e.next=15;break}return s.appLogin({statArgv:{source:8}}),e.abrupt("return");case 15:c.status=!l,c.likecount=l?c.likecount-1:c.likecount+1,t.setData({info:c});case 18:case"end":return e.stop()}}),e)})))()},getReplyList:function(){var e=this;return r(n().mark((function t(){var r,a,o,s,c,l,p,d;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,a=r.pageIndex,o=r.pageSize,s=r.id,t.prev=1,c={count:o,page:a,id:s,appid:38,datatype:"json",order:0},t.next=5,i.getReplyCommentList({data:c});case 5:if(1!=(l=t.sent).page||0!=l.commentlist.length){t.next=8;break}throw l;case 8:p=l.commentlist.length<o,d=u(l.commentlist)||[],d=e.data.replyList.concat(d),e.setData({commentCount:l.commentcount,replyList:d,replyEnd:p,isEmpty:0==d.length}),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(1),console.log(t.t0),e.setData({isEmpty:!0});case 18:case"end":return t.stop()}}),t,null,[[1,14]])})))()},likeReply:function(e){var t=e.detail,n=t.index,r=(t.replyId,this.data.replyList);r[n].liked=!0,r[n].replyUpCount=r[n].replyUpCount+1,this.setData({replyList:r})},isLogin:function(){var e=s.getUser();return!(!e||2==e.userstate)||(s.authorizelogin(),!1)},commentClick:function(e){e.detail?this.data.otherInfo=e.detail:this.data.otherInfo={},this.__commentBox=this.selectComponent("#commentInputBox"),this.__commentBox.showClick()},submitClick:(e=r(n().mark((function e(t){var r,a,o,u,c,l,p=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("这是输入的内容：",t.detail),s.isLogin()){e.next=6;break}return this.__commentBox.hideClick(),this.selectComponent("#loginBox").getUserInfo(),e.abrupt("return");case 6:if(0!=t.detail.length){e.next=9;break}return wx.showToast({title:"输入的评论不能为空!",icon:"none"}),e.abrupt("return");case 9:return r=this.data,a=r.id,o=r.otherInfo,e.prev=10,u=s.getUser(),c={_nosignparams:"_appid,_v",uc_ticket:u.session,currentMemberId:u.userid,adventureId:a,replyContent:"".concat(t.detail),autohomeua:"M\t1.0\tautohome\t1.0",_appid:"minipro"},o.replyId&&(c.targetReplyId=o.replyId),o.userId&&(c.targetMemberId=o.userId),console.log(c),e.next=18,i.publishNewsReview({data:c});case 18:if(0==(l=e.sent).returncode){e.next=21;break}throw l.message;case 21:wx.showLoading({title:"加载中"}),setTimeout((function(){wx.hideLoading(),wx.showToast({title:"评论成功",icon:"none"}),p.virtualComment(c,t.detail,l.result.ReplyId)}),2e3),e.next=29;break;case 25:e.prev=25,e.t0=e.catch(10),console.log(e.t0),wx.showToast({title:e.t0,icon:"none"});case 29:this.__commentBox.hideClick();case 30:case"end":return e.stop()}}),e,this,[[10,25]])}))),function(t){return e.apply(this,arguments)}),virtualComment:function(e,t,n){var r=this.data.replyList,a=s.getUser(),i={userId:a.userid,avatar:a.headimage,userName:a.nickname,content:t,quote:[],replayDate:"刚刚",replyId:n,replyUpCount:0,liked:0};if(e.targetReplyId){var o=r.map((function(e){return e.replyId})).indexOf(e.targetReplyId);r[o].quote.push(i)}else r.push(i);this.setData({replyList:r,isEmpty:0==r.length})},controlShowList:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];this.setData({replyList:n,pageIndex:t},(function(){e.getReplyList()}))},closereply:function(){this.setData({replyShow:!1})},reloadreply:function(e){var t=e.detail.result;this.data.commentList=[],this.data.nextReplyId=0;var n={replierName:t.RMemberName,replyContent:t.RContent,replyContent_encoded:"",replyId:t.ReplyId,replyTime:t.replydate,replyUpCount:0,replierAvatar:t.RUserHeaderImage},r=this.data.replyList;r.unshift(n),this.setData({replyList:r,isEmpty:!1})},commentFixClick:function(e){wx.pageScrollTo({duration:0,scrollTop:0})},shareMoments:function(e){console.log(e)}});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic-reply/index.js'});require("package/pages/topic-reply/index.js");$gwx5_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_34 || [];
function gz$gwx5_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'backgroundColorTop']])
Z([3,'handlerGobackClick'])
Z(z[0])
Z([[7],[3,'iconTheme']])
Z([[2,'||'],[[7],[3,'textOpacity']],[1,0]])
Z([[6],[[7],[3,'topicinfo']],[3,'topicName']])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([a,[3,'cnt-main '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'cnt-main-iphonex'],[1,'']]])
Z([3,'topicinfo.topicDesc'])
Z([3,'descOpenAction'])
Z([3,'main-desc-box'])
Z([[7],[3,'showOpen']])
Z([3,'main-list-box'])
Z([[6],[[6],[[7],[3,'feed']],[3,'list']],[3,'length']])
Z([[6],[[7],[3,'feed']],[3,'list']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'||'],[[2,'>='],[[6],[[6],[[7],[3,'feed']],[3,'list']],[3,'length']],[1,5]],[[6],[[7],[3,'feed']],[3,'isEnd']]])
Z([[6],[[7],[3,'feed']],[3,'isEnd']])
Z([3,'暂无数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_34=true;
var x=['./package/pages/topic/index.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_34_1()
var oBH=e_[x[0]].i
_ai(oBH,x[1],e_,x[0],1,1)
var xCH=_mz(z,'app-navigation',['back',0,'background',1,'bindback',1,'home',2,'iconTheme',3,'textOpacity',4,'title',5],[],e,s,gg)
_(r,xCH)
var oDH=_v()
_(r,oDH)
var fEH=_oz(z,8,e,s,gg)
var cFH=_gd(x[0],fEH,e_,d_)
if(cFH){
var hGH=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oDH.wxXCkey=3
cFH(hGH,hGH,oDH,gg)
gg.f=cur_globalf
}
else _w(fEH,x[0],4,14)
var oHH=_n('view')
_rz(z,oHH,'class',9,e,s,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,10,e,s,gg)){cIH.wxVkey=1
var oJH=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,13,e,s,gg)){lKH.wxVkey=1
}
lKH.wxXCkey=1
_(cIH,oJH)
}
var aLH=_n('view')
_rz(z,aLH,'class',14,e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,15,e,s,gg)){tMH.wxVkey=1
var bOH=_v()
_(tMH,bOH)
var oPH=function(oRH,xQH,fSH,gg){
var hUH=_n('topicCard')
_rz(z,hUH,'itemdata',18,oRH,xQH,gg)
_(fSH,hUH)
return fSH
}
bOH.wxXCkey=4
_2z(z,16,oPH,e,s,gg,bOH,'item','index','index')
var eNH=_v()
_(tMH,eNH)
if(_oz(z,19,e,s,gg)){eNH.wxVkey=1
var oVH=_n('list-loading')
_rz(z,oVH,'isEnd',20,e,s,gg)
_(eNH,oVH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
}
else{tMH.wxVkey=2
var cWH=_n('list-nodata')
_rz(z,cWH,'text',21,e,s,gg)
_(tMH,cWH)
}
tMH.wxXCkey=1
tMH.wxXCkey=3
tMH.wxXCkey=3
_(oHH,aLH)
cIH.wxXCkey=1
_(r,oHH)
oBH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic/index.wxml'] = [$gwx5_XC_34, './package/pages/topic/index.wxml'];else __wxAppCode__['package/pages/topic/index.wxml'] = $gwx5_XC_34( './package/pages/topic/index.wxml' );
	;__wxRoute = "package/pages/topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic/index.js";define("package/pages/topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),e=s(require("../../../requests/request.js")),o=s(require("../../../utils/debounce.js")),a=s(require("../../../utils/throttle.js")),n=s(require("../../../utils/dayjs.js")),i=s(require("../../../utils/util.js"));function s(t){return t&&t.__esModule?t:{default:t}}function c(o,a){(a=a||0)<=0&&(o.data.feed.list=[]),o.setData({"feed.loading":!0});var s=o.data,c=s.current,r=s.feed,u=wx.getStorageSync("cachekey.userinfo"),l="",d=0;u&&(l=u.data.session,d=u.data.userid);var p={data:{uc_ticket:l,userid:d,tid:o.data.tid,type:a<=0?0:a,_source:2}};"rec"==o.data.current?(p.data.score=0,p.data.imei=getApp().globalData.openid):1===a&&(p.data.score=r.minScore),e.default["rec"===c?"getTopicByJingXuan":"getTopicByReMen"](p).then((function(e){if(0===e.returncode){var s=e.result.topic||!1,c=e.result.uptopList,u=e.result.list,l=1===e.result.isloadmore;c.forEach((function(t){return t.isTop=!0}));var d=u;"rec"==o.data.current&&0===a&&(d=[].concat(t(c),t(u))),d.map((function(t){return function t(e,o){var a=!0;e._postContent=JSON.parse(e.postContent),e._time=i.default.wenDaTimeDiff(e.createTime,(0,n.default)().format("YYYY-MM-DD HH:mm:ss")),e._postPvAllCount=e.postPvAllCount,e._postPvAllCount>1e4&&(e._postPvAllCount=(e._postPvAllCount/1e4).toFixed(1)+"万");e._postContent.images&&(a=!1);e._postContent.video&&(a=!1);e._postContent.mediaInfo&&(a=!1);if(e._postContent.multiVoteInfo){a=!1;var s=Date.parse(new Date);e._postContent.multiVoteInfo.endTime<=s&&(e._postContent.multiVoteInfo.voteIndex=100)}if(e._postContent.lottery){a=!1;var c=e._postContent.lottery.lotteryTime;e._postContent.lottery._lotteryTime=(0,n.default)(c).format("YYYY-MM-DD HH:mm")}1===e.postType&&e.originPostInfo&&(a=!1,e.originPostInfo=t(e.originPostInfo,1));return e.isText=a,e}(t)})),s&&(s=function(t){t&&(t._topicPvAllCount=t.topicPvAllCount,t._discussCount=t.discussCount,t._topicPvAllCount>1e4&&(t._topicPvAllCount=(t._topicPvAllCount/1e4).toFixed(1)+"万"),t._discussCount>1e4&&(t._discussCount=(t._discussCount/1e4).toFixed(1)+"万"));return t}(s),o.setData({topicinfo:s})),o.setData({"feed.loading":!1,"feed.list":[].concat(t(r.list),t(d)),"feed.isEnd":l},(function(){0===a?(o.setData({networkAwait:!1}),function(t){wx.createSelectorQuery().select("#topicDesc").boundingClientRect().exec((function(e){if(e&&e.length){var o=e[0];750*o.height/o.width>150&&t.setData({descOpened:!1,showOpen:!0})}}))}(o)):-1===a&&wx.stopPullDownRefresh(),function(t,e){var o=t.data.feed,a=o.minScore,n=o.maxScore;e.map((function(t){t.score>n&&(n=t.score),(t.score<a||-1===a)&&(a=t.score)})),t.data.feed.minScore=a,t.data.feed.maxScore=n}(o,u)}))}else-1===a&&wx.stopPullDownRefresh(),o.setData({networkAwait:!1,networkFailed:!0})})).catch((function(t){o.setData({networkAwait:!1,networkFailed:!0})}))}Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,windowHeight:getApp().globalData.windowHeight,iconTheme:"white",rateOpacity:0,navOpacity:0,scrollTopNow:0,networkAwait:!0,networkFailed:!1,showBackTopBtn:!1,showOpen:!1,descOpened:!1,switchs:[{value:"rec",text:"精选",eventid:"autowx_topic_essence_click"},{value:"hot",text:"最热",eventid:"autowx_topic_hot_click"}],current:"rec",feed:{minScore:-1,maxScore:-1,loading:!1,isEnd:!1,list:[]}},onLoad:function(t){this.data.tid=t.tid,this.__scrollTo=(0,a.default)(this._scrollTo,150,{}),getApp().ah_stat().Page.init(),c(this)},reloadData:function(){c(this)},onReady:function(){},onShow:function(){getApp().ah_stat().pvBegin("autowx_topic_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_topic_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_topic_pv")},onPageScroll:function(t){this.__scrollTo(t)},onPullDownRefresh:function(){c(this,-1)},onReachBottom:function(){var t=this.data.feed;t.loading||t.isEnd||c(this,1)},onShareAppMessage:function(){var t=this.data.topicinfo,e=t.topicName,o=t.topicDesc,a=t.topicImg;return getApp().globalShareAction({title:o||e,imageUrl:a,path:"/package/pages/topic/index?tid=".concat(this.data.tid)})},_scrollTo:function(t){var e=this.data,o=e.windowHeight,a=e.showBackTopBtn;2*t.scrollTop-o>=0?a||this.setData({showBackTopBtn:!0}):a&&this.setData({showBackTopBtn:!1});var n=this.data.navigationBarHeight,i=(t.scrollTop-n)/n,s=i<=0?0:i<1?i:1;if(!(1===this.data.rateOpacity&&i>1||0===this.data.rateOpacity&&i<0)){var c=1==s||0==s?s:s.toFixed(1);c<=.5?this.setData({iconTheme:"white"}):this.setData({iconTheme:"black"}),this.setData({rateOpacity:s,backgroundColorTop:"rgba(255,255,255,".concat(c,")"),textOpacity:c})}},backPageTop:(0,o.default)((function(){wx.pageScrollTo({scrollTop:0,duration:100})}),300),descOpenAction:(0,o.default)((function(){this.data.showOpen&&this.setData({descOpened:!this.data.descOpened})}),200),switchAction:(0,o.default)((function(t){var e=this,o=this.data.current,a=t.currentTarget.dataset.item;a.value!==o&&this.setData({current:a.value},(function(){getApp().ah_stat().Event.stat("evt","click","".concat(a.eventid),"".concat(a.text)),e.data.feed.minScore=-1,e.data.feed.maxScore=-1,c(e)}))}),200)});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic/index.js'});require("package/pages/topic/index.js");$gwx5_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_35 || [];
function gz$gwx5_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'list-item'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'topicdata']],[3,'contentType']],[1,1]],[[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'images']]])
Z([3,'9'])
Z([[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'images']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'topicdata']],[3,'contentType']],[1,7]],[[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'mediaInfo']]])
Z([[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'mediaInfo']])
Z([[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'videoId']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'topicdata']],[3,'contentType']],[1,2]],[[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'video']]])
Z([[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'video']])
Z(z[11])
Z([3,'small'])
Z([[2,'==='],[[6],[[7],[3,'topicdata']],[3,'postType']],[1,1]])
Z([3,'clickTopic'])
Z([3,'item-box share-box'])
Z([[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'id']])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'contentType']],[1,1]],[[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'images']]])
Z(z[7])
Z([[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'images']])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'contentType']],[1,7]],[[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'mediaInfo']]])
Z([[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'mediaInfo']])
Z([[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'videoId']])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'contentType']],[1,2]],[[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'video']]])
Z([[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'video']])
Z(z[25])
Z(z[15])
Z([[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'multiVoteInfo']])
Z(z[30])
Z([[6],[[6],[[6],[[7],[3,'topicdata']],[3,'originPostInfo']],[3,'postContent']],[3,'lottery']])
Z(z[32])
Z(z[19])
Z([3,'list-item last-child'])
Z([[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'multiVoteInfo']])
Z(z[36])
Z([[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'lottery']])
Z(z[38])
Z([[6],[[7],[3,'topicdata']],[3,'id']])
Z([[2,'&&'],[[6],[[7],[3,'topicdata']],[3,'topicInfos']],[[2,'>'],[[6],[[6],[[7],[3,'topicdata']],[3,'topicInfos']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'topicdata']],[3,'topicInfos']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[6],[[6],[[7],[3,'topicdata']],[3,'postContent']],[3,'carSeriesTag']])
Z([[6],[[7],[3,'topicdata']],[3,'lbsLandmark']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_35=true;
var x=['./package/pages/topic/topic.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_35_1()
var lYH=e_[x[0]].i
_ai(lYH,x[1],e_,x[0],1,1)
var aZH=_mz(z,'app-navigation',['back',0,'home',1],[],e,s,gg)
_(r,aZH)
var t1H=_v()
_(r,t1H)
var e2H=_oz(z,3,e,s,gg)
var b3H=_gd(x[0],e2H,e_,d_)
if(b3H){
var o4H=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
t1H.wxXCkey=3
b3H(o4H,o4H,t1H,gg)
gg.f=cur_globalf
}
else _w(e2H,x[0],3,14)
var x5H=_n('view')
_rz(z,x5H,'hidden',4,e,s,gg)
var f7H=_n('view')
_rz(z,f7H,'class',5,e,s,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,6,e,s,gg)){c8H.wxVkey=1
var cAI=_mz(z,'images-box',['preview',-1,'imageSize',7,'images',1],[],e,s,gg)
_(c8H,cAI)
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,9,e,s,gg)){h9H.wxVkey=1
var oBI=_mz(z,'video-box',['clickplay',-1,'video',10,'videoid',1],[],e,s,gg)
_(h9H,oBI)
}
var o0H=_v()
_(f7H,o0H)
if(_oz(z,12,e,s,gg)){o0H.wxVkey=1
var lCI=_mz(z,'video-box',['clickplay',-1,'video',13,'videoid',1,'videotype',2],[],e,s,gg)
_(o0H,lCI)
}
c8H.wxXCkey=1
c8H.wxXCkey=3
h9H.wxXCkey=1
h9H.wxXCkey=3
o0H.wxXCkey=1
o0H.wxXCkey=3
_(x5H,f7H)
var o6H=_v()
_(x5H,o6H)
if(_oz(z,16,e,s,gg)){o6H.wxVkey=1
var aDI=_mz(z,'view',['bindtap',17,'class',1,'data-id',2],[],e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,20,e,s,gg)){tEI.wxVkey=1
var oJI=_mz(z,'images-box',['preview',-1,'imageSize',21,'images',1],[],e,s,gg)
_(tEI,oJI)
}
var eFI=_v()
_(aDI,eFI)
if(_oz(z,23,e,s,gg)){eFI.wxVkey=1
var fKI=_mz(z,'video-box',['clickplay',-1,'video',24,'videoid',1],[],e,s,gg)
_(eFI,fKI)
}
var bGI=_v()
_(aDI,bGI)
if(_oz(z,26,e,s,gg)){bGI.wxVkey=1
var cLI=_mz(z,'video-box',['clickplay',-1,'video',27,'videoid',1,'videotype',2],[],e,s,gg)
_(bGI,cLI)
}
var oHI=_v()
_(aDI,oHI)
if(_oz(z,30,e,s,gg)){oHI.wxVkey=1
var hMI=_n('vote-box')
_rz(z,hMI,'votedata',31,e,s,gg)
_(oHI,hMI)
}
var xII=_v()
_(aDI,xII)
if(_oz(z,32,e,s,gg)){xII.wxVkey=1
var oNI=_mz(z,'gift-box',['giftdata',33,'pid',1],[],e,s,gg)
_(xII,oNI)
}
tEI.wxXCkey=1
tEI.wxXCkey=3
eFI.wxXCkey=1
eFI.wxXCkey=3
bGI.wxXCkey=1
bGI.wxXCkey=3
oHI.wxXCkey=1
oHI.wxXCkey=3
xII.wxXCkey=1
xII.wxXCkey=3
_(o6H,aDI)
}
var cOI=_n('view')
_rz(z,cOI,'class',35,e,s,gg)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,36,e,s,gg)){oPI.wxVkey=1
var bUI=_n('vote-box')
_rz(z,bUI,'votedata',37,e,s,gg)
_(oPI,bUI)
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,38,e,s,gg)){lQI.wxVkey=1
var oVI=_mz(z,'gift-box',['giftdata',39,'pid',1],[],e,s,gg)
_(lQI,oVI)
}
var aRI=_v()
_(cOI,aRI)
if(_oz(z,41,e,s,gg)){aRI.wxVkey=1
var xWI=_v()
_(aRI,xWI)
var oXI=function(cZI,fYI,h1I,gg){
var c3I=_v()
_(h1I,c3I)
if(_oz(z,44,cZI,fYI,gg)){c3I.wxVkey=1
}
c3I.wxXCkey=1
return h1I
}
xWI.wxXCkey=2
_2z(z,42,oXI,e,s,gg,xWI,'item','index','index')
}
var tSI=_v()
_(cOI,tSI)
if(_oz(z,45,e,s,gg)){tSI.wxVkey=1
}
var eTI=_v()
_(cOI,eTI)
if(_oz(z,46,e,s,gg)){eTI.wxVkey=1
}
oPI.wxXCkey=1
oPI.wxXCkey=3
lQI.wxXCkey=1
lQI.wxXCkey=3
aRI.wxXCkey=1
tSI.wxXCkey=1
eTI.wxXCkey=1
_(x5H,cOI)
o6H.wxXCkey=1
o6H.wxXCkey=3
_(r,x5H)
lYH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic/topic.wxml'] = [$gwx5_XC_35, './package/pages/topic/topic.wxml'];else __wxAppCode__['package/pages/topic/topic.wxml'] = $gwx5_XC_35( './package/pages/topic/topic.wxml' );
	;__wxRoute = "package/pages/topic/topic";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic/topic.js";define("package/pages/topic/topic.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../../requests/request.js")),e=i(require("../../../utils/debounce.js")),a=i(require("../../../utils/dayjs.js")),o=i(require("../../../utils/util.js"));function i(t){return t&&t.__esModule?t:{default:t}}var n=[],r="";function s(t,e){if(t.postContent=JSON.parse(t.postContent),t._time=o.default.wenDaTimeDiff(t.createTime,(0,a.default)().format("YYYY-MM-DD HH:mm:ss")),t._postPvAllCount=t.postPvAllCount,t._postPvAllCount>1e4&&(t._postPvAllCount=(t._postPvAllCount/1e4).toFixed(1)+"万"),t.postContent.images&&(r=t.postContent.images[0].url),t.postContent.video&&(r=t.postContent.video.logo),t.postContent.mediaInfo&&(r=t.postContent.mediaInfo.img),t.postContent.multiVoteInfo){var i=Date.parse(new Date);t.postContent.multiVoteInfo.endTime<=i&&(t.postContent.multiVoteInfo.voteIndex=100)}if(t.postContent.lottery){var n=t.postContent.lottery.lotteryTime;t.postContent.lottery._lotteryTime=(0,a.default)(n).format("YYYY-MM-DD HH:mm")}return 1===t.postType&&t.originPostInfo&&(t.originPostInfo=s(t.originPostInfo,1)),t}Page({data:{isIphoneX:getApp().globalData.isIphoneX,networkAwait:!0,networkFailed:!1,topicdata:"",overobj:""},onLoad:function(e){try{this.data.overobj=e.overobj?JSON.parse(e.overobj):""}catch(t){}this.data.id=e.id,getApp().ah_stat().Page.init(),function(e){var a=wx.getStorageSync("cachekey.userinfo"),o="",i=0;a&&(o=a.data.session,i=a.data.userid);var r={data:{uc_ticket:o,userid:i,pid:e.data.id,_source:2}};t.default.getTopicDetailApp(r).then((function(t){0===t.returncode&&e.setData({topicdata:s(t.result)},(function(){e.data.overobj&&(n.articleEnd=wx.createIntersectionObserver(e),n.articleEnd.relativeToViewport({bottom:0}).observe("#articleOver",(function(t){0!=t.intersectionRatio&&(getApp().ah_stat().Event.stat("evt","click","recm_end_read_click",e.data.overobj),n.articleEnd.disconnect())}))),e.setData({networkAwait:!1})}))}))}(this),e.pageShowId=getApp().AH_STAT.Event.stat("evt","show",e.pageShowId,e)},onShow:function(){r="",getApp().ah_stat().pvBegin("autowx_topic_detail_pv"),this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onHide:function(){getApp().ah_stat().pvEnd("autowx_topic_detail_pv")},onUnload:function(){for(var t in getApp().ah_stat().pvEnd("autowx_topic_detail_pv"),n)n[t].disconnect()},onShareTimeline:function(){var t=this.options,e=this.data.topicdata,a=e.postContentText;return{imageUrl:e.postContentImg,title:a,query:o.default.setQueryParam(t).replace("?","")}},onShareAppMessage:function(){this.setData({navigationHidden:!0,navigationBarHeight:0});var t=this.data.topicdata.shareTitle;return getApp().globalShareAction({title:t,imageUrl:r,path:"/package/pages/topic/topic?id=".concat(this.data.id)})},clickTopic:(0,e.default)((function(t){var e=t.currentTarget.dataset.id;e||(e=t.detail.currentTarget.dataset.id);var a={source:"detail",pid:e};getApp().ah_stat().Event.stat("evt","click","autowx_topic_detail_click",a),wx.navigateTo({url:"/package/pages/topic/topic?id=".concat(e)})}),300),likeThisTopic:(0,e.default)((function(e){var a=this,o=e.currentTarget.dataset.target;if(!o.isliked){var i=wx.getStorageSync("cachekey.userinfo");if(i){var n={data:{uc_ticket:i.data.session,userid:i.data.userid,targetId:o.id,targetType:1}};t.default.addLikeCount(n).then((function(t){0!==t.returncode&&2001!==t.returncode||a.setData({"topicdata.isliked":1,"topicdata.postLikeCount":parseInt(o.postLikeCount)+1})}))}else wx.navigateTo({url:"/view/login/login"})}}),500)});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic/topic.js'});require("package/pages/topic/topic.js");$gwx5_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_36 || [];
function gz$gwx5_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'recommandList']],[3,'length']])
Z([[7],[3,'recommandList']])
Z([3,'index'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_36=true;
var x=['./package/tools/c1-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_36_1()
var l5I=_v()
_(r,l5I)
if(_oz(z,0,e,s,gg)){l5I.wxVkey=1
}
var a6I=_v()
_(r,a6I)
var t7I=function(b9I,e8I,o0I,gg){
var oBJ=_n('recommend-item')
_rz(z,oBJ,'item',3,b9I,e8I,gg)
_(o0I,oBJ)
return o0I
}
a6I.wxXCkey=4
_2z(z,1,t7I,e,s,gg,a6I,'item','index','index')
l5I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/c1-result/index.wxml'] = [$gwx5_XC_36, './package/tools/c1-result/index.wxml'];else __wxAppCode__['package/tools/c1-result/index.wxml'] = $gwx5_XC_36( './package/tools/c1-result/index.wxml' );
	;__wxRoute = "package/tools/c1-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/c1-result/index.js";define("package/tools/c1-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=(a(require("../../../utils/cache/cacheutil.js")),a(require("../../../service/location.js"))),c=a(require("../../../requests/request.js"));function a(e){return e&&e.__esModule?e:{default:e}}Page({data:{recommandList:[]},onLoad:function(e){var r=this;t.default.getArea().then((function(t){r.getPublicOrderSuccRecommand(t.cityid,e.specid,e.phone)}))},getPublicOrderSuccRecommand:function(t,a,n){var i=this;return r(e().mark((function r(){var s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,c.default.getPublicOrderSuccRecommand({data:{cityid:t,specid:a,phone:n}});case 3:if(0!==(s=e.sent).returncode){e.next=10;break}console.log("res.result.list",s.result.list),u=(s.result.list||[]).map((function(e){var r="".concat((e.MinPrice/1e4).toFixed(2)),t="".concat((e.MaxPrice/1e4).toFixed(2));return{price:e.MinPrice===e.MaxPrice?"".concat(r,"万"):"".concat(r,"-").concat(t,"万"),name:e.SeriesName,img:e.SpecImage,id:e.SeriesId}})),i.setData({recommandList:u}),e.next=11;break;case 10:throw s;case 11:e.next=15;break;case 13:e.prev=13,e.t0=e.catch(0);case 15:case"end":return e.stop()}}),r,null,[[0,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/c1-result/index.js'});require("package/tools/c1-result/index.js");$gwx5_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_37 || [];
function gz$gwx5_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'networkAwait']])
Z([1,false])
Z([3,'keyboardHideClick'])
Z([3,'container-box'])
Z(z[0])
Z([[7],[3,'conStyle']])
Z([1,true])
Z([[7],[3,'backgroundStyle']])
Z([[7],[3,'navTextColor']])
Z(z[6])
Z([[7],[3,'navTheme']])
Z([3,'低价车险'])
Z([3,'chexian-main'])
Z([3,'main__inputbox'])
Z([[2,'||'],[[7],[3,'keyboardShow']],[[6],[[7],[3,'plateNum']],[3,'length']]])
Z([3,'keyboardShowClick'])
Z([3,'main__input'])
Z([[7],[3,'keyboardShow']])
Z([[2,'||'],[[2,'!'],[[7],[3,'userInfo']]],[[7],[3,'hadVehicleDate']]])
Z(z[13])
Z([[2,'!'],[[7],[3,'userInfo']]])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([3,'号码保护中，仅通过虚拟号与您联系'])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[7],[3,'isCodeBoxShow']])
Z(z[17])
Z(z[2])
Z([3,'plateNumInput'])
Z([3,'addPlate'])
Z([3,'6'])
Z([[7],[3,'plateNum']])
Z([3,'appPrivacyPolicy'])
Z([3,'9000'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_37=true;
var x=['./package/tools/chexian/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_37_1()
var hEJ=_mz(z,'app-loading',['networkAwait',0,'networkFailed',1],[],e,s,gg)
_(r,hEJ)
var oFJ=_mz(z,'view',['bindtap',2,'class',1,'hidden',2,'style',3],[],e,s,gg)
var cGJ=_mz(z,'app-navigation',['back',6,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(oFJ,cGJ)
var oHJ=_n('view')
_rz(z,oHJ,'class',12,e,s,gg)
var tKJ=_n('view')
_rz(z,tKJ,'class',13,e,s,gg)
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,14,e,s,gg)){eLJ.wxVkey=1
var bMJ=_mz(z,'view',['catchtap',15,'class',1],[],e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,17,e,s,gg)){oNJ.wxVkey=1
}
oNJ.wxXCkey=1
_(eLJ,bMJ)
}
else{eLJ.wxVkey=2
}
eLJ.wxXCkey=1
_(oHJ,tKJ)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,18,e,s,gg)){lIJ.wxVkey=1
}
var xOJ=_n('view')
_rz(z,xOJ,'class',19,e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,20,e,s,gg)){oPJ.wxVkey=1
}
var cRJ=_mz(z,'safe-icon',['isEncryp',21,'tipTxt',1],[],e,s,gg)
_(xOJ,cRJ)
var fQJ=_v()
_(xOJ,fQJ)
if(_oz(z,23,e,s,gg)){fQJ.wxVkey=1
}
oPJ.wxXCkey=1
fQJ.wxXCkey=1
_(oHJ,xOJ)
var aJJ=_v()
_(oHJ,aJJ)
if(_oz(z,24,e,s,gg)){aJJ.wxVkey=1
}
lIJ.wxXCkey=1
aJJ.wxXCkey=1
_(oFJ,oHJ)
_(r,oFJ)
var cDJ=_v()
_(r,cDJ)
if(_oz(z,25,e,s,gg)){cDJ.wxVkey=1
var hSJ=_mz(z,'keyboard',['bind:close',26,'bind:get',1,'boardName',2,'maxLength',3,'textValue',4],[],e,s,gg)
_(cDJ,hSJ)
}
var oTJ=_mz(z,'app-privacy-policy',['id',31,'zIndex',1],[],e,s,gg)
_(r,oTJ)
cDJ.wxXCkey=1
cDJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/chexian/index.wxml'] = [$gwx5_XC_37, './package/tools/chexian/index.wxml'];else __wxAppCode__['package/tools/chexian/index.wxml'] = $gwx5_XC_37( './package/tools/chexian/index.wxml' );
	;__wxRoute = "package/tools/chexian/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/chexian/index.js";define("package/tools/chexian/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/defineProperty"),n=h(require("../../../utils/cache/cacheutil.js")),i=h(require("../../../requests/request.js")),o=h(require("../../../utils/debounce.js")),r=h(require("../../../service/user.js")),s=h(require("../../../utils/util.js")),u=h(require("../../../utils/dayjs.js")),c=require("../../../utils/verify");function h(e){return e&&e.__esModule?e:{default:e}}var l,d=getApp().globalData,f=d.navigationBarHeight,p=d.windowWidth;function v(e){if(e.length<6||e.length>7)return!1;var t=e.split("")[0];if(!/[A-Z]/i.test(t))return!1;return!!/^[A-Za-z0-9]*$/.test(e)}function b(e){for(var t="",a=e.split(""),n=e.length,i=0;i<n;i++){var o=a[i];i>2&&i<7&&(o="*"),t+=o}return t}Page({__loginBack:!1,data:{networkAwait:!0,pvareaid:0,hadVehicleDate:!1,keyboardShow:!1,provPopShow:!1,selectedProv:"京",shortCityArr:["京","津","沪","冀","晋","蒙","辽","吉","黑","苏","浙","皖","闽","赣","鲁","豫","鄂","湘","粤","琼","渝","川","贵","云","桂","陕","甘","青","宁","新","藏","","","","",""],plateNum:"A",conStyle:"padding-top: calc(514rpx - ".concat((l=f,Math.ceil(750/p*l)),"rpx);"),navTheme:"wihte",navTextColor:"#ffffff",backgroundStyle:"transparent",selectDate:"",number:0,isCodeBoxShow:!1,isShowPhone:!1,submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,isReadPolicyChecked:!1},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_chexian_pv",e),this.setData({pvareaid:e.pvareaid||6846839},(function(){t.getBaseData(),t.getInquiryNumber()}))},onReady:function(){this.setData({networkAwait:!1})},onShow:function(){var e=this,t=this.data.submitPhone,a=r.default.getUser(),n=a?a.phone:"";t||this.setData({submitPhone:n,hiddenPhone:n?b(n):"",isShowPhone:!n}),this.setData({userInfo:a},(function(){e.__loginBack&&(e.getBaseData(),e.__loginBack=!1)}))},onShareAppMessage:function(){return{title:"低价车险",path:"/package/tools/chexian/index"}},onPageScroll:function(e){e.scrollTop>40?"wihte"===this.data.navTheme&&this.setData({backgroundStyle:"#ffffff",navTextColor:"#111E36",navTheme:"black"}):"black"===this.data.navTheme&&this.setData({backgroundStyle:"transparent",navTextColor:"#ffffff",navTheme:"wihte"})},goLogin:(0,o.default)((function(){this.__loginBack=!0,wx.navigateTo({url:"/view/login/login?noauth=1"})}),300),provSelect:(0,o.default)((function(){if(!this.data.userInfo)return console.log("未登录 去登录"),void this.goLogin();this.setData({provPopShow:!0})}),300),hideProvSelect:(0,o.default)((function(){this.setData({provPopShow:!1})}),300),selectProvOption:(0,o.default)((function(e){var t=e.currentTarget.dataset.item;this.setData({selectedProv:t}),this.hideProvSelect(),this.keyboardShowClick()}),300),keyboardShowClick:(0,o.default)((function(e){var t=this.data,a=t.userInfo,n=t.keyboardShow;if(!a)return console.log("未登录 去登录"),void this.goLogin();n?console.log("已经显示了，不再渲染"):this.setData({keyboardShow:!0})}),300),keyboardHideClick:(0,o.default)((function(e){this.setData({keyboardShow:!1})}),300),plateNumInput:function(e){this.setData({plateNum:e.detail})},isBotLoginClick:(0,o.default)((function(){this.data.userInfo||this.goLogin()}),300),bindDateChange:function(e){this.setData({selectDate:e.detail.value})},cinSubmitInfo:function(e){var t=this,n=e.currentTarget.dataset.value,i=e.detail.value,o=i.trim();this.setData(a({},n,o)),"submitPhone"===n&&((0,c.clearCountDown)(this),this.setData({hiddenPhone:b(i.trim())},(function(){11===o.length&&t.isNeedCheckPhone()})))},focusClick:function(e){var t=e.currentTarget.dataset.value;e.detail.value;"submitPhone"!==t||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=e.currentTarget.dataset.value,a=e.detail.value;"submitPhone"===t&&11===a.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},clearSubmitInfo:function(e){var t=e.currentTarget.dataset.value;this.setData(a({},t,"")),"submitPhone"===t&&((0,c.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},isNeedCheckPhone:function(){var e=this.data;e.submitPhone!==e.userInfo.phone?this.setData({isCodeBoxShow:!0}):this.setData({isCodeBoxShow:!1})},getCodeClick:(0,o.default)((function(){var e=this.data.submitPhone,t=s.default.regExpPhone(e);t?wx.showToast({icon:"none",title:t}):(0,c.smsSendCode)(this,{keyName:"codeTimeCount",mobile:e},!0)})),checkSwitchTap:(0,o.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),makePhoneClick:(0,o.default)((function(){getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):wx.makePhoneCall({phoneNumber:"400-880-1651"})}),300),toH5:(0,o.default)((function(){var e=encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=6003");wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(e)})}),300),toInquiry:(0,o.default)(t(e().mark((function t(){var a,i,o,r,u,h,l,d,f,p,b,g=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,i=a.pvareaid,o=a.plateNum,r=a.userInfo,u=a.submitPhone,h=a.submitCode,l=a.selectDate,d=a.selectedProv,f=a.isCodeBoxShow,p=a.isReadPolicyChecked,r){e.next=5;break}return console.log("未登录去登录"),this.goLogin(),e.abrupt("return");case 5:if(o){e.next=8;break}return wx.showToast({icon:"none",title:"请选择填写车牌号码"}),e.abrupt("return");case 8:if(v("".concat(o))){e.next=11;break}return wx.showToast({icon:"none",title:"车牌号格式错误"}),e.abrupt("return");case 11:if(l){e.next=14;break}return wx.showToast({icon:"none",title:"请选择车险到期日"}),e.abrupt("return");case 14:if(!(b=s.default.regExpPhone(u))){e.next=18;break}return wx.showToast({icon:"none",title:b}),e.abrupt("return");case 18:if(p){e.next=21;break}return getApp().privacyPopup((function(){g.setData({isReadPolicyChecked:!0}),g.toInquiry()})),e.abrupt("return");case 21:if(!f){e.next=33;break}return e.prev=22,e.next=25,(0,c.smsValidateCode)(u,h);case 25:if(e.sent){e.next=29;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 29:e.next=33;break;case 31:e.prev=31,e.t0=e.catch(22);case 33:n.default.put(n.default.InquPhone,u,-1),getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{linkid:"xs_wxapp_9999999999_QBBJ—BY1_0000_gCPkbC7e",pvareaid:i}),this._submit({data:{source:2,pvid:i,bookDate:l,licenceNo:"".concat(d).concat(o),pcpopclub:r.session,phone:u,businessid:getApp().globalData.inquiryAppKeyId}});case 36:case"end":return e.stop()}}),t,this,[[22,31]])}))),300),_submit:function(a){var n=this;return t(e().mark((function t(){var o,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.setInquiryCheXian(a);case 3:if(0!==(o=e.sent).returncode){e.next=8;break}console.log("上报成功了"),e.next=9;break;case 8:throw o;case 9:e.next=13;break;case 11:e.prev=11,e.t0=e.catch(0);case 13:return e.prev=13,r=n.data.number,n.setData({number:r+1}),wx.navigateTo({url:"/package/tools/chexian/result/index"}),e.finish(13);case 18:case"end":return e.stop()}}),t,null,[[0,11,13,18]])})))()},getBaseData:function(){var a=this;return t(e().mark((function t(){var n,o,s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=r.default.getUser()){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,e.next=6,i.default.getHistoryByCheXian({data:{pcpopclub:n.session,pageNum:1,pageSize:1}});case 6:if(o=e.sent,!(0===parseInt(o.responesCode)&&o.val.length>0)){e.next=15;break}s=o.val[0].vehicleLicenseCode,console.log("获取到了车牌，哪个字段是车险到期日"),"",u=s.substring(1,s.length),a.setData({plateNum:u,selectDate:"",selectedProv:s.substring(0,1),hadVehicleDate:"".length>0}),e.next=16;break;case 15:throw o;case 16:e.next=20;break;case 18:e.prev=18,e.t0=e.catch(3);case 20:case"end":return e.stop()}}),t,null,[[3,18]])})))()},getInquiryNumber:function(){var a=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:i.default.getInquiryNumbersCheXian().then((function(e){0===e.returncode&&e.result?a.handleNumber(e.result.bookcount):a.handleNumber(10238)})).catch((function(e){a.handleNumber(10238)}));case 1:case"end":return e.stop()}}),t)})))()},handleNumber:function(e){var t=parseInt(e)+parseInt((0,u.default)().date())%10;this.setData({number:t})}});
},{isPage:true,isComponent:true,currentFile:'package/tools/chexian/index.js'});require("package/tools/chexian/index.js");$gwx5_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_38 || [];
function gz$gwx5_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_38=true;
var x=['./package/tools/chexian/result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_38_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/chexian/result/index.wxml'] = [$gwx5_XC_38, './package/tools/chexian/result/index.wxml'];else __wxAppCode__['package/tools/chexian/result/index.wxml'] = $gwx5_XC_38( './package/tools/chexian/result/index.wxml' );
	;__wxRoute = "package/tools/chexian/result/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/chexian/result/index.js";define("package/tools/chexian/result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};var n=getApp().AH_STAT,_="xs_wxapp_9999999999_QCZJXCX（UC）CJHCWXQYDBCXXJKP_0000_0ZsFPxxK";Page({onLoad:function(){n.Event.stat("evt","show","auto_link_enter_show",{linkid:_})},toBaoYang:(0,e.default)((function(){n.Event.stat("evt","click","auto_link_enter_click",{linkid:_})}),300)});
},{isPage:true,isComponent:true,currentFile:'package/tools/chexian/result/index.js'});require("package/tools/chexian/result/index.js");$gwx5_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_39 || [];
function gz$gwx5_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-box'])
Z([[6],[[7],[3,'forwardInfo']],[3,'extInfo']])
Z([3,'yjhx'])
Z(z[1])
Z([1,true])
Z([[7],[3,'navBarBg']])
Z([3,'handlerGobackClick'])
Z([[7],[3,'navBarColor']])
Z(z[4])
Z([3,'nav-bar'])
Z([3,'我要换车'])
Z([[2,'&&'],[[6],[[7],[3,'newSpecInfo']],[3,'specId']],[[6],[[7],[3,'oldSpecInfo']],[3,'specId']]])
Z([3,'report-carton'])
Z([[7],[3,'oldCarPrice']])
Z([[7],[3,'newCarPrice']])
Z([[7],[3,'priceDifference']])
Z([[7],[3,'teleValue']])
Z([[7],[3,'showCode']])
Z([3,'selectDealer'])
Z([3,'options'])
Z([[6],[[7],[3,'newDealerIds']],[3,'length']])
Z([3,'handleSwitchTap'])
Z([3,'oldForNew'])
Z(z[4])
Z([[6],[[7],[3,'oldSpecInfo']],[3,'specId']])
Z([3,'appPrivacyPolicy'])
Z(z[4])
Z([3,'9000'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_39=true;
var x=['./package/tools/old-for-new/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_39_1()
var lWJ=_n('view')
_rz(z,lWJ,'class',0,e,s,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,1,e,s,gg)){aXJ.wxVkey=1
var b1J=_mz(z,'interactive-forward',['bizType',2,'extInfo',1],[],e,s,gg)
_(aXJ,b1J)
}
var o2J=_mz(z,'app-navigation',['back',4,'background',1,'bindback',2,'color',3,'home',4,'id',5,'title',6],[],e,s,gg)
_(lWJ,o2J)
var tYJ=_v()
_(lWJ,tYJ)
if(_oz(z,11,e,s,gg)){tYJ.wxVkey=1
var f5J=_n('view')
_rz(z,f5J,'class',12,e,s,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,13,e,s,gg)){c6J.wxVkey=1
}
var h7J=_v()
_(f5J,h7J)
if(_oz(z,14,e,s,gg)){h7J.wxVkey=1
}
var o8J=_v()
_(f5J,o8J)
if(_oz(z,15,e,s,gg)){o8J.wxVkey=1
}
c6J.wxXCkey=1
h7J.wxXCkey=1
o8J.wxXCkey=1
_(tYJ,f5J)
var x3J=_v()
_(tYJ,x3J)
if(_oz(z,16,e,s,gg)){x3J.wxVkey=1
}
var o4J=_v()
_(tYJ,o4J)
if(_oz(z,17,e,s,gg)){o4J.wxVkey=1
}
var c9J=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,20,e,s,gg)){o0J.wxVkey=1
}
o0J.wxXCkey=1
_(tYJ,c9J)
x3J.wxXCkey=1
o4J.wxXCkey=1
}
var lAK=_mz(z,'introduce-four',['bind:switchTap',21,'introduceType',1,'isSwitch',2],[],e,s,gg)
_(lWJ,lAK)
var eZJ=_v()
_(lWJ,eZJ)
if(_oz(z,24,e,s,gg)){eZJ.wxVkey=1
}
aXJ.wxXCkey=1
aXJ.wxXCkey=3
tYJ.wxXCkey=1
eZJ.wxXCkey=1
_(r,lWJ)
var aBK=_mz(z,'app-privacy-policy',['id',25,'usedCar',1,'zIndex',2],[],e,s,gg)
_(r,aBK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/old-for-new/index.wxml'] = [$gwx5_XC_39, './package/tools/old-for-new/index.wxml'];else __wxAppCode__['package/tools/old-for-new/index.wxml'] = $gwx5_XC_39( './package/tools/old-for-new/index.wxml' );
	;__wxRoute = "package/tools/old-for-new/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/old-for-new/index.js";define("package/tools/old-for-new/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/objectSpread2"),r=f(require("../../../utils/cache/cacheutil.js")),i=f(require("../../../service/location.js")),s=f(require("../../../requests/request.js")),c=f(require("../../../utils/util.js")),d=f(require("../../../service/user.js")),o=f(require("../../../utils/debounce.js")),l=f(require("../../../utils/aes.js")),p=require("../../../utils/verify"),u=require("../../../service/getOrderCity");function f(e){return e&&e.__esModule?e:{default:e}}var h=getApp().globalData,I=h.statusBarHeight,g=h.isIphoneX,v="https://z.autoimg.cn/miniprogram_service/wxapp/share/common/yjhx_def.jpg";function m(e){wx.showToast({title:e,icon:"none",duration:1500})}Page({data:{linkId:"xs_iOS_9999999999_XCXYJHXMRDD_0000_dLlYkwgH",statusBarHeight:I,isIphoneX:g,navBarBg:"rgba(0,0,0,0)",navBarColor:"#FFFFFF",tapList:["信息提交，获取评估方案","专线客服为您提供尊享服务。","根据所选，提供免费检测，贷款审核，新车报价服务。","出具检测报告，轻松补差价购车。"],currentIndex:0,city:"北京",cityInfo:{cityId:110100,cityName:"北京"},selcity:"",newSpecInfo:{},oldSpecInfo:{},newDefaultInfo:{},oldDefaultInfo:{},dealerList:[],newDealerIds:[],oldDealerIds:"",selectType:"new",selectedSpec:"",teleValue:"",submitName:"客户",oldCarPrice:"",devalue:"",pageTypeLinkId:"",markerShow:!0,statementChecked:!1,codeValue:"",codeTime:60,showCode:!1,key2:"apisx.",keyT:"com",keyOne:"che168.",forwardInfo:{imageUrlResult:v}},onLoad:function(e){var r=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_exchange_pv",n(n({},e),{},{seriesid:e.seriesId||0,specid:e.specId||0}));var s=e.seriesId,c=e.linkId,d=e.specId;c&&this.setData({linkId:c});var o=wx.getStorageSync("oldCarId");i.default.getArea().then((function(e){r.setData({"cityInfo.cityId":parseInt(e.cityid),"cityInfo.cityName":e.cityname,"cityInfo.provinceId":parseInt(e.provinceid),area:e},a(t().mark((function e(){var a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!parseInt(o)){e.next=4;break}return r.setData({selectType:"old"}),e.next=4,r.loadSpecMsg(parseInt(o));case 4:if(r.setData({selectType:"new"}),a="",!d){e.next=12;break}return a="xs_wxapp_9999999999_QCZJXCX（UC）CXJJXJAN_0000_dEskZhfh",e.next=10,r.loadSpecMsg(d);case 10:e.next=17;break;case 12:if(!s){e.next=17;break}return a="xs_wxapp_9999999999_QCZJXCX（UC）CXGCJSQCCJJ_0000_PtHBkmOv",r.data.newSpecInfo.seriesId=parseInt(s),e.next=17,r.loadHotSpecBySeries(r.data.newSpecInfo.seriesId);case 17:return r.setData({pageTypeLinkId:a}),e.next=20,r.getStatementChecked();case 20:case"end":return e.stop()}}),e)}))))}))},onReady:function(){var e=this;r.default.get("cachekey.InquPhone").then((function(t){e.setData({teleValue:t})})).catch((function(){r.default.get("cachekey.userphone").then((function(t){e.setData({teleValue:t})})).catch((function(){e.setData({showCode:!0})}))})),this.changeMarker()},onShow:function(){var t=this;getApp().ah_stat().pvBegin("my_car_change_newcar_detail_pv");var a=this.data,n=a.selectedSpec,r=a.selcity,i=a.selectType,s=a.cityInfo,c=a.oldSpecInfo,d=a.newSpecInfo,o=a.selectDealerIds;if(r){var l=r.name,p=r.id;s.cityName=l,s.cityId=p,this.setData({cityInfo:s,area:r},(function(){t.hannelCityEscalation()})),this.getDate(d.specId,"new"),this.getDate(c.specId,"old"),this.data.selcity=""}if(n){if("old"===i){if(parseInt(n.specid)!==c.specId){var u=parseInt(n.specid);wx.setStorageSync("oldCarId",u),this.loadSpecMsg(u)}}else if("new"===i&&parseInt(n.specid)!==d.specId){var f=parseInt(n.specid);this.loadSpecMsg(f)}this.data.selectedSpec=""}o&&"object"===e(o)&&o.length>0&&(this.setData({newDealerIds:o}),this.data.selectDealerIds=[])},handleSelect:function(e){var t=e.currentTarget.dataset.type,a="203040";"new"==t&&(a="zaishou"),this.setData({selectType:t}),wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=spec&extentName=".concat(a)})},loadHotSpecBySeries:function(e){var n=this;return a(t().mark((function a(){var r,i,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.data.newSpecInfo,i={data:{seriesId:e}},t.prev=2,t.next=5,s.default.getAttentionBySeries(i);case 5:0===(c=t.sent).returncode&&(d=c.result.id,r.specId=parseInt(d),n.setData({newSpecInfo:r},(function(){n.loadSpecMsg(d)}))),t.next=11;break;case 9:t.prev=9,t.t0=t.catch(2);case 11:case"end":return t.stop()}}),a,null,[[2,9]])})))()},loadSpecMsg:function(e){var n=this;return a(t().mark((function a(){var r,i,c,d,o,l,p,u,f,h,I,g,v,m,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.data,i=r.newSpecInfo,c=r.oldSpecInfo,d=r.selectType,o={data:{specId:e}},t.prev=2,t.next=5,s.default.getSpecInfoquick(o);case 5:if(0!==(l=t.sent).returncode){t.next=37;break}if(p=l.result,u=p.seriesinfo,f=u.brandid,h=u.brandname,I=p.seriesid,g=p.seriesname,v=p.specid,m=p.specname,y=p.whiteimg,"new"!==d){t.next=21;break}return i.brandId=f,i.brandName=h,i.seriesId=parseInt(I),i.seriesName=g,i.specId=parseInt(v),i.specName=m,i.specImg=y,n.setData({newSpecInfo:i},(function(){n.setShareData({newSpecInfo:i})})),t.next=19,n.getDate(i.specId,d);case 19:t.next=32;break;case 21:if("old"!==d){t.next=32;break}return c.brandId=f,c.brandName=h,c.seriesId=parseInt(I),c.seriesName=g,c.specId=parseInt(v),c.specName=m,c.specImg=y,n.setData({oldSpecInfo:c},(function(){n.setShareData({oldSpecInfo:c})})),t.next=32,n.getDate(c.specId,d);case 32:if(!i.specId||!c.specId){t.next=37;break}return t.next=35,n.getOldOrNewcarDate("old");case 35:return t.next=37,n.getOldOrNewcarDate("new");case 37:t.next=41;break;case 39:t.prev=39,t.t0=t.catch(2);case 41:case"end":return t.stop()}}),a,null,[[2,39]])})))()},getOldDate:function(e){var n=this;return a(t().mark((function a(){var r,i,c,d,o,l,p,u,f,h,I,g,v,m,y,w;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.data,i=r.oldDefaultInfo,c=i.mileage,d=i.date,o=r.cityInfo,l=o.provinceId,p=o.cityId,u={data:{specid:e,firstregtime:d,pid:l,cid:p,mileage:c}},t.prev=2,t.next=5,s.default.getSpecAutoassess(u);case 5:0===(f=t.sent).returncode&&(h=f.result.result.conditionb,I=h.split("-"),g=I[1],n.setData({oldCarPrice:g})),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(2),console.error(t.t0);case 12:return v={data:{specid:e,firstregtime:d,pid:l,cid:p,mileage:c,_appversion:"2.04v"}},t.prev=13,t.next=16,s.default.getEstimateDevalue(v);case 16:0===(m=t.sent).returncode&&(y=m.result[0].conditon,w="",y.map((function(e){"b"==e.grade&&(w=(e.q1-e.q4).toFixed(2))})),n.setData({devalue:w})),t.next=23;break;case 20:t.prev=20,t.t1=t.catch(13),console.error(t.t1);case 23:case"end":return t.stop()}}),a,null,[[2,9],[13,20]])})))()},getOldOrNewcarDate:function(e){var n=this;return a(t().mark((function a(){var r,i,c,d,o,l,p,u,f,h,I,g,v,m,y,w,x,k,D,b,S;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.data,i=r.area,c=i.provinceid,i.cityid,o=r.newDefaultInfo,l=o.mileage,p=o.date,u=r.oldDefaultInfo,f=u.mileage,h=u.date,I=r.oldSpecInfo,I.brandId,I.seriesId,g=I.specId,v=r.newSpecInfo.specId,d=n.data.area.id?n.data.area.id:n.data.area.cityid,m={},"old"==e?m.data={specid:g,firstregtime:h,pid:c,cid:d,mileage:f}:"new"==e&&(m.data={specid:v,firstregtime:p,pid:c,cid:d,mileage:l}),t.prev=4,t.next=7,s.default.getSpecAutoassess(m);case 7:0===(y=t.sent).returncode&&(w=y.result.result,x=w.newcarprice,k=w.conditionb,D=k.split("-"),b=D[1],"old"==e?n.setData({oldCarPrice:b}):"new"==e&&n.setData({newCarPrice:x}),S=(n.data.newCarPrice-n.data.oldCarPrice).toFixed(2),n.setData({priceDifference:S})),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(4),console.error("error",t.t0);case 14:case"end":return t.stop()}}),a,null,[[4,11]])})))()},getDate:function(e,n){var r=this;return a(t().mark((function a(){var i,c,d,o,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return"new"==n&&(r.data.newDealerIds=[],r.setData({newDealerIds:[]})),i={data:{specId:e}},t.prev=2,t.next=5,s.default.getAssessmileAgeYear(i);case 5:0===(c=t.sent).returncode&&(d=c.result.result,o=d.buydate,l=d.mileage,o=o.replace(/-/g,"/"),l*=1e4,"old"==n?(r.setData({"oldDefaultInfo.mileage":l,"oldDefaultInfo.date":o}),r.getOldDate(e)):"new"==n&&r.setData({"newDefaultInfo.mileage":l,"newDefaultInfo.date":o})),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(2),console.error(t.t0);case 12:r.getDealers();case 13:case"end":return t.stop()}}),a,null,[[2,9]])})))()},getDealers:function(){var e=this;return a(t().mark((function a(){var n,r,i,c,d,o,l,p,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.newDealerIds=[],e.setData({newDealerIds:[]}),t.prev=2,n=e.data,r=n.newSpecInfo,i=r.seriesId,c=r.specId,d=n.cityInfo.cityId,e.data.newDealerIds=[],e.setData({newDealerIds:[]}),o={seriesIds:i,specIds:c,cityId:d,appKey:"leads",type:"ctrl",complement:1,sortType:0},t.next=9,s.default.getDealerListFromCluePlatform({data:o});case 9:if(1==(l=t.sent).status&&l.data){t.next=12;break}throw l;case 12:if(0!==(p=(p=l.data.dealerList)||[]).length){t.next=16;break}throw l;case 16:u=p.filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({newDealerIds:u}),t.next=24;break;case 20:t.prev=20,t.t0=t.catch(2),console.log(t.t0),e.setData({newDealerIds:[]});case 24:case"end":return t.stop()}}),a,null,[[2,20]])})))()},selectDealer:function(){var e=this.data,t=e.newSpecInfo,a=t.seriesId,n=t.specId,r=e.cityInfo.cityId,i=e.newDealerIds;if(i.length){var s=c.default.setQueryParam({seriesid:a,specid:n,cityid:r,dealerIds:i.join(",")});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(s)})}},handleSbmit:(0,o.default)(a(t().mark((function e(){var a,n,r,i,s,d,o=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,n=a.newSpecInfo,r=a.oldSpecInfo,i=a.cityInfo.cityId,s=a.teleValue,d=c.default.regExpPhone(s),null!=r.specId&&null!=r.specId){e.next=5;break}return m("请选择旧车"),e.abrupt("return");case 5:if(null!=n.specId&&null!=n.specId){e.next=8;break}return m("请选择新车"),e.abrupt("return");case 8:if(null!=i&&null!=i){e.next=11;break}return m("请选择城市"),e.abrupt("return");case 11:if(!d){e.next=14;break}return m(d),e.abrupt("return");case 14:if(!this.data.showCode||this.data.codeValue){e.next=17;break}return m("请输入验证码"),e.abrupt("return");case 17:if(this.data.statementChecked){e.next=20;break}return getApp().privacyPopup((function(){o.setData({statementChecked:!0}),o.handleSbmit()})),e.abrupt("return");case 20:if(!this.data.showCode){e.next=32;break}return e.prev=21,e.next=24,(0,p.smsValidateCodeV2)(s,this.data.codeValue);case 24:if(e.sent){e.next=28;break}return m("验证码不正确"),e.abrupt("return");case 28:e.next=32;break;case 30:e.prev=30,e.t0=e.catch(21);case 32:n.type="new",r.type="old",this.validation(n,this.data.showCode),this.validation(r,this.data.showCode);case 36:case"end":return e.stop()}}),e,this,[[21,30]])}))),300),validation:function(e,t){var a,n=e.seriesId,i=e.specId,s=e.type,o=this.data,l=o.linkId,p=o.cityInfo.cityId,u=o.submitName,f=o.teleValue,h=o.newDealerIds,I=c.default.encode64(f),g="",v="";"old"==s?(a=1,g=11):"new"==s&&(g=2,a=0,v=h.join(",")),getApp().ah_stat().Event.stat("evt","click","auto_link_send_click",{linkid:l,seriesid:n,specid:i}),r.default.put(r.default.InquPhone,f,-1);var m={data:{seriesid:n,specid:i,cityid:p,linkid:l,userName:u,phoneNum:I,keyext:getApp().inquiryKeyExt7(),keyExt4:getApp().inquiryKeyExt4(),openid:getApp().globalData.openid,userid:d.default.getUser()?d.default.getUser().userid:0,appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,keyTypeId:g,checkzh:a}};v&&(m.data.dealerId=v);var y=getApp().inquiryPhoneEncrypted(f);y&&(m.data.mobilePhoneEncrypted=y),r.default.put(r.default.LatelyInquirySeriesId,n,-1),this._inquiry(m,f,s,t)},_inquiry:function(e,n,r,i){var d=this;return a(t().mark((function a(){var n,i,o,l,u,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=d.data,i=n.newSpecInfo,o=n.newDefaultInfo,l=n.oldSpecInfo,u=n.oldDefaultInfo,t.prev=1,t.next=4,s.default.selinquiryBySpecId(e);case 4:t.next=8;break;case 6:t.prev=6,t.t0=t.catch(1);case 8:return t.prev=8,d.setData({showCode:!1}),(0,p.clearCountDown)(d),"old"==r&&(f=c.default.setQueryParam({newDate:o.date,newSpecid:i.specId,newMileage:o.mileage,oldDate:u.date,oldBrandid:l.brandId,oldSeriesid:l.seriesId,oldSpecid:l.specId,oldMileage:u.mileage,pageTypeLinkId:e.data.linkid}),wx.navigateTo({url:"/package/tools/old-for-new/replacement-report/index".concat(f)})),t.finish(8);case 13:case"end":return t.stop()}}),a,null,[[1,6,8,13]])})))()},handleAddCaluation:(0,o.default)((function(e){var t=this.data,a=t.area,n=(t.selcity,t.teleValue),r=t.linkId,i=t.oldDefaultInfo,s=i.mileage,c=(i.date,t.oldSpecInfo),o=c.brandId,p=c.seriesId,u=c.specId,f=t.key2,h=t.keyOne,I=t.keyT,g=d.default.getUser(),v=l.default.AES.encrypt(n,l.default.enc.Utf8.parse("".concat(f).concat(h).concat(I)),{iv:l.default.enc.Utf8.parse("0000000000000000"),mode:l.default.mode.CBC,padding:l.default.pad.Pkcs7}).toString(),m={memberid:g?g.userid:0,pid:parseInt(a.provinceid),cid:parseInt(a.id||a.cityid),aid:parseInt(a.countyid),mobile:v,brandid:o,seriesid:p,specid:u,mileage:String((s/1e4).toFixed(2)),sessionid:getApp().globalData.openid||0,carpid:parseInt(a.provinceid),carcid:parseInt(a.id||a.cityid),appKey:getApp().globalData.inquiryAppKey,linkid:r,keyExt4:getApp().inquiryKeyExt4(),keySupplyBusinessId:"44"},y=getApp().inquiryPhoneEncrypted(m.mobile);y&&(m.mobilePhoneEncrypted=y)})),_handleAddCalation:function(e){var n=this;return a(t().mark((function a(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:try{getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{type:1,linkid:e.linkId||n.data.linkId,specid:e.specid,seriesid:e.seriesid})}catch(e){}if(e.mobile){t.next=4;break}return wx.navigateTo({url:"/view/login/login?noauth=1"}),t.abrupt("return");case 4:if(e.carpid&&e.carcid){t.next=7;break}return wx.showToast({icon:"none",title:"请先选择车辆所在地"}),t.abrupt("return");case 7:return t.prev=7,t.next=10,s.default.addScbCaluation_new({data:e});case 10:if(0===(r=t.sent).returncode){t.next=13;break}throw r;case 13:t.next=17;break;case 15:t.prev=15,t.t0=t.catch(7);case 17:return t.prev=17,wx.navigateTo({url:"/package/tools/c1-result/index?specid=".concat(e.specid,"&phone=").concat(e.mobile)}),t.finish(17);case 20:case"end":return t.stop()}}),a,null,[[7,15,17,20]])})))()},handleInputTele:function(e){var t=this,a=e.detail.value;a=this.validateNumber(a),this.setData({showCode:!0,teleValue:a},(function(){11===a.length&&t.hannelCityEscalation()}))},hannelCityEscalation:function(){var e=this;return a(t().mark((function a(){var n,r,i,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,r=n.cityInfo.cityId,i=n.teleValue,t.prev=1,t.next=4,(0,u.onGetOrderCity)({submitPhone:i,cityid:r});case 4:s=t.sent,e.setData({cityInfo:{cityId:s.cityid,cityName:s.cityname}},(function(){e.getDealers()})),t.next=10;break;case 8:t.prev=8,t.t0=t.catch(1);case 10:case"end":return t.stop()}}),a,null,[[1,8]])})))()},handleInputCode:function(e){var t=e.detail.value;this.setData({codeValue:t})},validateNumber:function(e){return e.replace(/\D/g,"")},handleDeletTele:function(e){this.setData({teleValue:""}),(0,p.clearCountDown)(this)},statementTap:function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})},handlePriClick:function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://m.che168.com/html/declaration202210.html"))})},handleSelectCity:function(){wx.navigateTo({url:"/view/city/index"})},selectCity:(0,o.default)((function(){wx.navigateTo({url:"/publicPackage/pages/select-province/index"})}),300),handleSwitchTap:function(e){var t=e.detail;this.setData({currentIndex:t})},changeMarker:function(){var e=this,t=setTimeout((function(){e.setData({markerShow:!1}),clearTimeout(t)}),3e3)},onHide:function(){getApp().ah_stat().pvEnd("my_car_change_newcar_detail_pv")},onUnload:function(){getApp().ah_stat().pvEnd("my_car_change_newcar_detail_pv")},onPageScroll:function(e){var t=this.data,a=t.navBarBg,n=t.navBarColor;e.scrollTop>=30?(a="rgba(255,255,255,1)",n="#000000"):(a="rgba(0,0,0,0)",n="#FFFFFF"),this.setData({navBarBg:a,navBarColor:n})},onShareTimeline:function(){var e=this.data.forwardInfo,t=c.default.setQueryParam(n(n({},this.options),{},{sendfrom:"timeline"})).replace("?","");return{title:e.title?e.title:"爱车估值- 汽车之家二手车，免费精准估值",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/common/yjhx_timeline.jpg",query:t}},onShareAppMessage:function(){var e=this.data.forwardInfo,t=c.default.setQueryParam(n(n({},this.options),{},{sendfrom:"wechat"})),a=getApp().globalIsPc(),r=e.title?e.title:"爱车估值- 汽车之家二手车，免费精准估值";return getApp().globalShareAction({title:r,imageUrl:a?v:e.imageUrlResult,path:"/package/tools/old-for-new/index".concat(t)})},statementCheckTap:function(){this.setData({statementChecked:!this.data.statementChecked})},getStatementChecked:function(){var e=this;return a(t().mark((function a(){var n,r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data.newSpecInfo.seriesId||0,t.prev=1,t.next=4,(0,p.getPrivacyConfig)(n);case 4:r=t.sent,e.setData({statementChecked:r}),t.next=10;break;case 8:t.prev=8,t.t0=t.catch(1);case 10:case"end":return t.stop()}}),a,null,[[1,8]])})))()},getCodeTap:function(){var e=this.data.teleValue,t=c.default.regExpPhone(e);t?m(t):(0,p.smsSendCodeV2)(this,{keyName:"codeTime",mobile:e})},setShareData:function(e){var t=this.data.forwardInfo;t.title="以旧换新-旧车置换，省心服务，至高可享万元补贴",t.extInfo||(t.extInfo={}),e.newSpecInfo&&(t.extInfo.newSpecInfo=e.newSpecInfo),e.oldSpecInfo&&(t.extInfo.oldSpecInfo=e.oldSpecInfo),this.setData({forwardInfo:t})}});
},{isPage:true,isComponent:true,currentFile:'package/tools/old-for-new/index.js'});require("package/tools/old-for-new/index.js");$gwx5_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_40 || [];
function gz$gwx5_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-box'])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'#000000'])
Z(z[1])
Z([3,'black'])
Z([3,'我要换车'])
Z([3,'report-carton'])
Z([[7],[3,'oldCarPrice']])
Z([[7],[3,'newCarPrice']])
Z([[7],[3,'priceDifference']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_40=true;
var x=['./package/tools/old-for-new/replacement-report/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_40_1()
var eDK=_n('view')
_rz(z,eDK,'class',0,e,s,gg)
var bEK=_mz(z,'app-navigation',['back',1,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(eDK,bEK)
var oFK=_n('view')
_rz(z,oFK,'class',7,e,s,gg)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,8,e,s,gg)){xGK.wxVkey=1
}
var oHK=_v()
_(oFK,oHK)
if(_oz(z,9,e,s,gg)){oHK.wxVkey=1
}
var fIK=_v()
_(oFK,fIK)
if(_oz(z,10,e,s,gg)){fIK.wxVkey=1
}
xGK.wxXCkey=1
oHK.wxXCkey=1
fIK.wxXCkey=1
_(eDK,oFK)
_(r,eDK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/old-for-new/replacement-report/index.wxml'] = [$gwx5_XC_40, './package/tools/old-for-new/replacement-report/index.wxml'];else __wxAppCode__['package/tools/old-for-new/replacement-report/index.wxml'] = $gwx5_XC_40( './package/tools/old-for-new/replacement-report/index.wxml' );
	;__wxRoute = "package/tools/old-for-new/replacement-report/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/old-for-new/replacement-report/index.js";define("package/tools/old-for-new/replacement-report/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),a=d(require("../../../../utils/cache/cacheutil.js")),r=d(require("../../../../service/location.js")),n=d(require("../../../../requests/request.js")),c=d(require("../../../../utils/debounce.js")),o=d(require("../../../../service/user.js")),s=d(require("../../../../utils/dayjs.js"));d(require("../../../../utils/util.js"));function d(e){return e&&e.__esModule?e:{default:e}}Page({data:{newDate:"",newSpecid:0,newMileage:0,oldDate:"",oldBrandid:0,oldSeriesid:0,oldSpecid:0,oldMileage:0,area:{},oldCarPrice:"",newCarPirce:"",priceDifference:"",recommandList:[],pageTypeLinkId:"",submitPhone:"",checkcar:!0,carsInfo:[{isLight:!1,key:"5",value:"急售"},{isLight:!1,key:"10",value:"无事故"},{isLight:!1,key:"15",value:"一手车"},{isLight:!1,key:"20",value:"手续齐全"},{isLight:!1,key:"25",value:"公户车"},{isLight:!1,key:"30",value:"有抵押"}]},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_exchange_result_pv"),r.default.getArea().then((function(a){t.setData(i(i({},e),{},{area:a})),t.getDate("old"),t.getDate("new")}))},onReady:function(){},onShow:function(){var e=this;a.default.get(a.default.USERPHONE).then((function(t){e.setData({submitPhone:t})})).catch((function(t){a.default.get(a.default.InquPhone).then((function(t){e.setData({submitPhone:t})}))}))},onHide:function(){},onUnload:function(){this.__observerCard&&this.__observerCard.disconnect()},getDate:function(i){var a=this;return t(e().mark((function t(){var r,c,o,s,d,u,l,p,h,f,g,v,b,k,y,m,w,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.data,c=r.area,o=c.provinceid,s=c.cityid,d=r.oldDate,u=r.oldMileage,l=r.newDate,p=r.newMileage,h=r.oldSpecid,f=r.newSpecid,g={},"old"==i?g.data={specid:h,firstregtime:d,pid:o,cid:s,mileage:u}:"new"==i&&(g.data={specid:f,firstregtime:l,pid:o,cid:s,mileage:p}),e.prev=3,e.next=6,n.default.getSpecAutoassess(g);case 6:0===(v=e.sent).returncode&&(b=v.result.result,k=b.newcarprice,y=b.conditionb,m=y.split("-"),w=m[1],"old"==i?a.setData({oldCarPrice:w}):"new"==i&&a.setData({newCarPrice:k}),x=(a.data.newCarPrice-a.data.oldCarPrice).toFixed(2),a.setData({priceDifference:x})),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),console.error("error",e.t0);case 13:case"end":return e.stop()}}),t,null,[[3,10]])})))()},getPublicOrderSuccRecommand:function(){var e=this,t=this;a.default.get("cachekey.InquPhone").then((function(a){var r={data:{cityid:t.data.area.cityid,specid:t.data.newSpecid,phone:a}};n.default.getPublicOrderSuccRecommand(r).then((function(t){var a=t.result.list||[];a=a.map((function(e){return i(i({},e),{},{price:"".concat((e.MinPrice/1e4).toFixed(2),"万"),originalPrice:"".concat((e.MinOriginalPrice/1e4).toFixed(2),"万")})})),e.setData({recommandList:a},(function(){setTimeout((function(){e.observerInquiry()}),500)}))}))}))},handleToInquiry:function(e){var t=e.currentTarget.dataset,i=t.index,a=t.item,r=a.SeriesId,n=a.SpecId,c=this.data.pageTypeLinkId;getApp().inquiry({linkid:c,seriesid:r,specid:n}),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:c,position:i,seriesid:r,specid:n})},observerInquiry:function(){var e=this;this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({top:-10,bottom:-10}).observe(".inquiry-box",(function(t){if(0!=t.intersectionRatio){var i=e.data.pageTypeLinkId,a=t.dataset,r=a.index,n=a.item,c=n.SeriesId,o=n.SpecId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:i,position:r,seriesid:c,specid:o})}}))},selCarCity:(0,c.default)((function(e){wx.navigateTo({url:"/view/city/index"})}),300),checkCarChange:function(e){this.setData({checkcar:e.detail.value})},selTags:(0,c.default)((function(e){var t=e.currentTarget.dataset,i=t.index,a=t.item,r=this.data.carsInfo.map((function(e,t){return t===parseInt(i)&&(e.isLight=!a.isLight),e}));this.setData({carsInfo:r})}),300),handleAddCaluation:(0,c.default)((function(e){var t=this.data,i=t.area,a=t.oldDate,r=t.oldBrandid,n=t.oldSeriesid,c=t.oldSpecid,d=t.oldMileage,u=t.selcity,l=t.checkcar,p=t.carsInfo,h=t.submitPhone,f=t.pageTypeLinkId,g=o.default.getUser(),v=p.filter((function(e){return e.isLight})).map((function(e){return e.key})).join(","),b={memberid:g?g.userid:0,pid:i.provinceid,cid:i.cityid,mobile:g&&g.phone?g.phone:h,brandid:r,seriesid:n,specid:c,yearid:(0,s.default)(a).year(),monthid:(0,s.default)(a).month(),mileage:(d/1e4).toFixed(2),sessionid:getApp().globalData.openid||0,tag:v,carpid:u?u.provinceid:0,carcid:u?u.id:0,checkcar:l?10:0,appKey:getApp().globalData.inquiryAppKey,businessId:getApp().globalData.inquiryAppKeyId,linkId:f,keyExt4:getApp().inquiryKeyExt4()},k=getApp().inquiryPhoneEncrypted(b.mobile);k&&(b.mobilePhoneEncrypted=k),this._handleAddCalation(b)})),_handleAddCalation:function(i){return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{type:1,linkid:i.linkId,specid:i.specid,seriesid:i.seriesid})}catch(e){}if(i.mobile){e.next=4;break}return wx.navigateTo({url:"/view/login/login?noauth=1"}),e.abrupt("return");case 4:if(i.carpid&&i.carcid){e.next=7;break}return wx.showToast({icon:"none",title:"请先选择车辆所在地"}),e.abrupt("return");case 7:if(i.checkcar){e.next=10;break}return wx.showToast({icon:"none",title:"请勾同意上门检测"}),e.abrupt("return");case 10:if(i.tag){e.next=13;break}return wx.showToast({icon:"none",title:"请选择车辆概况"}),e.abrupt("return");case 13:return e.prev=13,e.next=16,n.default.addScbCaluation({data:i});case 16:if(0===(a=e.sent).returncode){e.next=19;break}throw a;case 19:e.next=23;break;case 21:e.prev=21,e.t0=e.catch(13);case 23:return e.prev=23,wx.navigateTo({url:"/package/tools/c1-result/index?specid=".concat(i.specid,"&phone=").concat(i.mobile)}),e.finish(23);case 26:case"end":return e.stop()}}),t,null,[[13,21,23,26]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/old-for-new/replacement-report/index.js'});require("package/tools/old-for-new/replacement-report/index.js");$gwx5_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_41 || [];
function gz$gwx5_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_41=true;
var x=['./package/tools/sellcar/components/content-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_41_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sellcar/components/content-list/index.wxml'] = [$gwx5_XC_41, './package/tools/sellcar/components/content-list/index.wxml'];else __wxAppCode__['package/tools/sellcar/components/content-list/index.wxml'] = $gwx5_XC_41( './package/tools/sellcar/components/content-list/index.wxml' );
	;__wxRoute = "package/tools/sellcar/components/content-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sellcar/components/content-list/index.js";define("package/tools/sellcar/components/content-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{isCheckedXieyi:!1},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/tools/sellcar/components/content-list/index.js'});require("package/tools/sellcar/components/content-list/index.js");$gwx5_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_42 || [];
function gz$gwx5_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_42=true;
var x=['./package/tools/sellcar/components/img-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_42_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sellcar/components/img-list/index.wxml'] = [$gwx5_XC_42, './package/tools/sellcar/components/img-list/index.wxml'];else __wxAppCode__['package/tools/sellcar/components/img-list/index.wxml'] = $gwx5_XC_42( './package/tools/sellcar/components/img-list/index.wxml' );
	;__wxRoute = "package/tools/sellcar/components/img-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sellcar/components/img-list/index.js";define("package/tools/sellcar/components/img-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i,r=(i=require("../../../../../utils/debounce"))&&i.__esModule?i:{default:i};Component({data:{imgList:[{name:"机动车行驶证",src:"https://z.autoimg.cn/miniprogram_service/wxapp/sellingcars/img01.png"},{name:"机动车登记证（产证）",src:"https://z.autoimg.cn/miniprogram_service/wxapp/sellingcars/img02.png"},{name:"车钥匙、备用钥匙",src:"https://z.autoimg.cn/miniprogram_service/wxapp/sellingcars/img03.png"},{name:"车辆购置税完税证",src:"https://z.autoimg.cn/miniprogram_service/wxapp/sellingcars/img04.png"},{name:"交强保险单",src:"https://z.autoimg.cn/miniprogram_service/wxapp/sellingcars/img05.png"},{name:"车辆说明书、保养手册",src:"https://z.autoimg.cn/miniprogram_service/wxapp/sellingcars/img06.png"},{name:"车主身份证明原件",src:"https://z.autoimg.cn/miniprogram_service/wxapp/sellingcars/img07.png"},{name:"车主银行卡复印件",src:"https://z.autoimg.cn/miniprogram_service/wxapp/sellingcars/img08.png"}]},methods:{imgClick:(0,r.default)((function(i){var r=i.currentTarget.dataset.itemimg;wx.previewImage({current:r,urls:this.data.imgList.map((function(i){return i.src}))})}),300)}});
},{isPage:false,isComponent:true,currentFile:'package/tools/sellcar/components/img-list/index.js'});require("package/tools/sellcar/components/img-list/index.js");$gwx5_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_43 || [];
function gz$gwx5_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_43=true;
var x=['./package/tools/sellcar/components/market-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sellcar/components/market-box/index.wxml'] = [$gwx5_XC_43, './package/tools/sellcar/components/market-box/index.wxml'];else __wxAppCode__['package/tools/sellcar/components/market-box/index.wxml'] = $gwx5_XC_43( './package/tools/sellcar/components/market-box/index.wxml' );
	;__wxRoute = "package/tools/sellcar/components/market-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sellcar/components/market-box/index.js";define("package/tools/sellcar/components/market-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("../../../../../utils/dayjs.js")),a=n(require("../../../../../requests/request.js"));function n(e){return e&&e.__esModule?e:{default:e}}Component({data:{dealrecord:[],dealcase:[]},lifetimes:{attached:function(){var n=this;return r(e().mark((function r(){var s,u,c,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,a.default.sellingGetTTPdealInfo({data:{_appid:"lightapp"}});case 3:if(0===(s=e.sent).returncode){e.next=6;break}throw s;case 6:u=s.result,c=u.dealrecord,i=u.dealcase,n.setData({dealrecord:c,dealcase:i.map((function(e){return e.registedate=(0,t.default)(e.registedate).format("YYYY年"),e}))}),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(0),console.error(e.t0);case 13:case"end":return e.stop()}}),r,null,[[0,10]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'package/tools/sellcar/components/market-box/index.js'});require("package/tools/sellcar/components/market-box/index.js");$gwx5_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_44 || [];
function gz$gwx5_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_44=true;
var x=['./package/tools/sellcar/components/qa-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_44_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sellcar/components/qa-list/index.wxml'] = [$gwx5_XC_44, './package/tools/sellcar/components/qa-list/index.wxml'];else __wxAppCode__['package/tools/sellcar/components/qa-list/index.wxml'] = $gwx5_XC_44( './package/tools/sellcar/components/qa-list/index.wxml' );
	;__wxRoute = "package/tools/sellcar/components/qa-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sellcar/components/qa-list/index.js";define("package/tools/sellcar/components/qa-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({data:{isCheckedXieyi:!1,questionIndex:1},methods:{questionClick:(0,t.default)((function(e){var t=e.currentTarget.dataset.index;this.setData({questionIndex:t})}),300)}});
},{isPage:false,isComponent:true,currentFile:'package/tools/sellcar/components/qa-list/index.js'});require("package/tools/sellcar/components/qa-list/index.js");$gwx5_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_45 || [];
function gz$gwx5_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_45=true;
var x=['./package/tools/sellcar/components/swiper-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_45_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sellcar/components/swiper-box/index.wxml'] = [$gwx5_XC_45, './package/tools/sellcar/components/swiper-box/index.wxml'];else __wxAppCode__['package/tools/sellcar/components/swiper-box/index.wxml'] = $gwx5_XC_45( './package/tools/sellcar/components/swiper-box/index.wxml' );
	;__wxRoute = "package/tools/sellcar/components/swiper-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sellcar/components/swiper-box/index.js";define("package/tools/sellcar/components/swiper-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{isCheckedXieyi:!1},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/tools/sellcar/components/swiper-box/index.js'});require("package/tools/sellcar/components/swiper-box/index.js");$gwx5_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_46 || [];
function gz$gwx5_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'forwardInfo']],[3,'extInfo']])
Z([3,'sellcar'])
Z(z[0])
Z([3,'sellingcar-container'])
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z(z[4])
Z([[6],[[7],[3,'navData']],[3,'theme']])
Z([[2,'&&'],[[7],[3,'orderInfo']],[[6],[[7],[3,'orderInfo']],[3,'cclid']]])
Z([[6],[[7],[3,'orderInfo']],[3,'seriesId']])
Z([3,'xieyiClick'])
Z([3,'sellingcars-xieyi'])
Z([[7],[3,'isLogin']])
Z([3,'getPageData'])
Z([3,'appLogin'])
Z([3,'appPrivacyPolicy'])
Z(z[4])
Z([3,'9000'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_46=true;
var x=['./package/tools/sellcar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_46_1()
var aPK=_v()
_(r,aPK)
if(_oz(z,0,e,s,gg)){aPK.wxVkey=1
var tQK=_mz(z,'interactive-forward',['bizType',1,'extInfo',1],[],e,s,gg)
_(aPK,tQK)
}
var eRK=_n('view')
_rz(z,eRK,'class',3,e,s,gg)
var oTK=_mz(z,'app-navigation',['back',4,'background',1,'home',2,'iconTheme',3],[],e,s,gg)
_(eRK,oTK)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,8,e,s,gg)){bSK.wxVkey=1
var xUK=_v()
_(bSK,xUK)
if(_oz(z,9,e,s,gg)){xUK.wxVkey=1
}
xUK.wxXCkey=1
}
var oVK=_n('content-list')
_(eRK,oVK)
var fWK=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,12,e,s,gg)){cXK.wxVkey=1
}
cXK.wxXCkey=1
_(eRK,fWK)
var hYK=_n('swiper-box')
_(eRK,hYK)
var oZK=_n('market-box')
_(eRK,oZK)
bSK.wxXCkey=1
_(r,eRK)
var c1K=_mz(z,'app-user-login',['bind:success',13,'id',1],[],e,s,gg)
_(r,c1K)
var o2K=_mz(z,'app-privacy-policy',['id',15,'usedCar',1,'zIndex',2],[],e,s,gg)
_(r,o2K)
aPK.wxXCkey=1
aPK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sellcar/index.wxml'] = [$gwx5_XC_46, './package/tools/sellcar/index.wxml'];else __wxAppCode__['package/tools/sellcar/index.wxml'] = $gwx5_XC_46( './package/tools/sellcar/index.wxml' );
	;__wxRoute = "package/tools/sellcar/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sellcar/index.js";define("package/tools/sellcar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),i=u(require("../../../service/getLocation.js")),r=u(require("../../../requests/request.js")),n=u(require("../../../utils/debounce.js")),s=u(require("../../../utils/dayjs.js")),c=u(require("../../../utils/util.js")),o=u(require("../../../config")),l=u(require("../../../service/user.js"));function u(e){return e&&e.__esModule?e:{default:e}}var d="https://z.autoimg.cn/miniprogram_service/wxapp/share/common/sellcar_def.jpg";Page({_pageTimer:0,_pageSelCity:!1,data:{navData:{blackShare:"https://z.autoimg.cn/miniprogram_service/wxapp/articles/series-share.png",background:"transparent",theme:"black",color:"#000000"},keyReleaseId:4418700,sourcethree:1162,linkid:"",isLogin:!1,phoneHideNumber:"",userInfo:null,cityInfo:null,specInfo:null,orderInfo:null,isCheckedXieyi:!1,selectCity:null,selectedSpec:null,selectedUserCar:null,forwardInfo:{imageUrlResult:d}},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_sellcar_pv",e),this.setData({linkid:e.linkid||e.linkId||"xs_wxapp_9999999999_XCXESCGJMCXQY_0000_cepA8HXI"})},onShow:function(){var e=this;this.getPageData("onShow");var t=this.data,a=t.selcity,i=t.selectedSpec,r=t.selectedUserCar;a&&(this._pageSelCity=!0,this.setData({cityInfo:JSON.parse(JSON.stringify({countyId:a.countyid,countyName:a.countyname,cityId:a.id,cityName:a.name,provinceId:a.provinceid,provinceName:a.provincename})),selcity:null},(function(){e.setInquiry()}))),r&&this.setData({specInfo:JSON.parse(JSON.stringify({brandId:r.brandid,brandName:r.brandname,seriesId:r.seriesid,seriesName:r.seriesname,specId:r.specid,specName:r.specname,yearid:(0,s.default)(r.registedate).year(),monthid:(0,s.default)(r.registedate).month(),mileage:r.mileage})),selectedUserCar:null},(function(){e.setInquiry()})),i&&this.setData({specInfo:JSON.parse(JSON.stringify({brandId:i.brandid,brandName:i.brandname,seriesId:i.seriesid,seriesName:i.seriesname,specId:i.specid,specName:i.specname})),selectedSpec:null},(function(){e.setInquiry()})),this.data.pageWaitForLogin&&!i&&this.setInquiry(),this.data.specInfo&&this.setShareData(this.data.specInfo)},onPageScroll:function(e){var t=e.scrollTop;t>20&&this.setData({"navData.background":"#FFFFFF"}),t<=20&&this.setData({"navData.background":"transparent"})},onShareAppMessage:function(){var e=this.data.forwardInfo,t=c.default.setQueryParam(a(a({},this.options),{},{sendfrom:"wechat"})),i=getApp().globalIsPc(),r=e.title?e.title:"高价卖车-高价回收旧车，让卖车更省心";return getApp().globalShareAction({title:r,imageUrl:i?d:e.imageUrlResult,path:"/package/tools/sellcar/index".concat(t)})},onShareTimeline:function(){var e=this.data.forwardInfo,t=c.default.setQueryParam(a(a({},this.options),{},{sendfrom:"timeline"})),i=e.title?e.title:"高价卖车-高价回收旧车，让卖车更省心";return getApp().globalShareAction({title:i,imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/common/sellcar_timeline.jpg",path:"/package/tools/sellcar/index".concat(t)})},statementTap:(0,n.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://m.che168.com/html/declaration202210.html"))})}),300),toSellingOrder:(0,n.default)((function(){var e=this.data,t=e.specInfo.seriesId,a=e.orderInfo.cclid;wx.navigateTo({url:"/package/tools/sellcar/sellcar-success/index?cclid=".concat(a,"&seriesid=").concat(t)})}),300),selSpecClick:(0,n.default)((function(){wx.navigateTo({url:"/publicPackage/pages/select-oldcar/index?pagetype=sellingcars"})}),300),selCityClick:(0,n.default)((function(){wx.navigateTo({url:"/publicPackage/pages/select-province/index"})}),300),signUpClick:(0,n.default)((function(){var e=this,t=this.data,a=t.isLogin,i=t.cityInfo;t.isCheckedXieyi?i&&i.countyId?a?this.selSpecClick():l.default.appLogin({statArgv:{source:0}}):this.selCityClick():getApp().privacyPopup((function(){e.setData({isCheckedXieyi:!0}),e.signUpClick()}))}),300),xieyiClick:(0,n.default)((function(){var e=this,t=this.data,a=t.isCheckedXieyi,i=t.cityInfo,r=t.isLogin;this.setData({isCheckedXieyi:!a},(function(){var t=wx.getStorageSync("cachekey.ershouchePT"),a=(0,s.default)().format("YYYYMMDD");e.data.isCheckedXieyi&&i&&i.countyId&&t!==a&&r&&(e.setInquiry(),wx.setStorageSync("cachekey.ershouchePT",a))}))}),300),setInquiry:function(){var i=this;return t(e().mark((function t(){var n,u,d,p,g,y,f,h,m,I,k,v,b,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=i.data,u=n.keyReleaseId,d=n.sourcethree,p=n.cityInfo,g=n.userInfo,y=n.specInfo,f=n.linkid,h=n.isCheckedXieyi,getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{linkid:f,seriesid:y&&y.seriesId?y.seriesId:0,specid:y&&y.specId?y.specId:0}),h){e.next=5;break}return console.log("未勾选协议不上报"),e.abrupt("return");case 5:if(p&&p.countyId){e.next=7;break}return e.abrupt("return");case 7:if(!y||g){e.next=10;break}return l.default.appLogin({callFrom:"pop-inquiry",statArgv:{source:0}}),e.abrupt("return");case 10:if(g&&g.phone){e.next=13;break}return console.log("没手机号不调用线索上报接口"),e.abrupt("return");case 13:if(m="",I=0,!y||!y.specId){e.next=26;break}return e.prev=15,e.next=18,r.default.getAssessmileageyear({data:{appid:"miniprogram",specid:y.specId}});case 18:k=e.sent,m=k.result.buydate,I=k.result.mileage?1e3*k.result.mileage:0,e.next=26;break;case 23:e.prev=23,e.t0=e.catch(15),console.error(e.t0,"----配置");case 26:return v=getApp().inquiryKeyExt7({countyid:p?p.countyId:0}),b=getApp().inquiryKeyExt4(),x={linkid:f,keyext:v,keyExt4:b,appKey:o.default.inquiryAppKey,appKeyId:o.default.inquiryAppKeyId,keyPurposeBrandId:y&&y.brandId?y.brandId:0,seriesid:y&&y.seriesId?y.seriesId:0,specid:y&&y.specId?y.specId:0,userid:g?g.userid:0,cityid:p?p.cityId:0,phoneNum:g?c.default.encode64(g.phone):"",splitCode:0,keyPrivateFlag:0,keyTypeId:11},y&&y.specId&&p.countyId&&(x.keyext=getApp().inquiryKeyExt7(a(a({},JSON.parse(x.keyext)),{},{sourcethree:d})),x.keyExt1=u,x.keyReleaseId=u,x.keyCarMileage=I,x.keyFirstCardTime=(0,s.default)(m).format("YYYY-MM-DD HH:mm:ss")),e.prev=30,console.log("提交线索"),e.next=34,r.default.selinquiryBySpecId({data:x});case 34:e.next=39;break;case 36:e.prev=36,e.t1=e.catch(30),console.error(e.t1);case 39:return e.prev=39,x.specid?(console.log("提交了高质线索之后，再到这页面再提交就重新选车"),i.setData({specInfo:null}),wx.navigateTo({url:"/package/tools/sellcar/sellcar-success/index?seriesid=".concat(x.seriesid,"&buydate=").concat(m)})):console.log("提交了普通线索"),e.finish(39);case 42:case"end":return e.stop()}}),t,null,[[15,23],[30,36,39,42]])})))()},getPageData:function(a){var r=this;return t(e().mark((function t(){var n,s,o,u,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=null,s=null,o=l.default.getUser(),u=wx.getStorageSync("cachekey.userphone"),r.data.cityInfo&&r.data.cityInfo.countyId){e.next=15;break}return e.prev=4,e.next=7,(0,i.default)();case 7:d=e.sent,n=JSON.parse(JSON.stringify({countyId:d.countyid||0,countyName:d.countyname,cityId:d.cityid,cityName:d.cityname,provinceId:d.provinceid,provinceName:d.provincename})),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(4),console.log("获取城市",e.t0);case 14:r.setData({cityInfo:n,pageWaitForLogin:!1},(function(){}));case 15:r.setData({userInfo:o,orderInfo:s,isLogin:!!o,phoneHideNumber:u?c.default.hideMobile(u.data):""},(function(){a.currentTarget&&"appLogin"===a.currentTarget.id&&r.setInquiry()}));case 16:case"end":return e.stop()}}),t,null,[[4,11]])})))()},setShareData:function(e){var t=this.data.forwardInfo;t.title="高价卖车-高价回收旧车，让卖车更省心",t.imageUrlResult=d,t.extInfo={},t.extInfo.specName=e.seriesName+" "+e.specName,this.setData({forwardInfo:t})}});
},{isPage:true,isComponent:true,currentFile:'package/tools/sellcar/index.js'});require("package/tools/sellcar/index.js");$gwx5_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_47 || [];
function gz$gwx5_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sellingcar-detail'])
Z([a,[3,'padding-top: '],[[7],[3,'navigationBarHeight']],[3,'px;']])
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z(z[2])
Z([[6],[[7],[3,'navData']],[3,'theme']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'buyNum']],[[7],[3,'buyNum']]],[[2,'&&'],[[7],[3,'frateInfo']],[[6],[[7],[3,'frateInfo']],[3,'year']]]])
Z([[2,'&&'],[[7],[3,'carcaluationInfo']],[[6],[[7],[3,'carcaluationInfo']],[3,'seriesname']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_47=true;
var x=['./package/tools/sellcar/sellcar-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_47_1()
var a4K=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var b7K=_mz(z,'app-navigation',['back',2,'background',1,'home',2,'iconTheme',3],[],e,s,gg)
_(a4K,b7K)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,6,e,s,gg)){t5K.wxVkey=1
}
var e6K=_v()
_(a4K,e6K)
if(_oz(z,7,e,s,gg)){e6K.wxVkey=1
}
var o8K=_n('img-list')
_(a4K,o8K)
var x9K=_n('qa-list')
_(a4K,x9K)
t5K.wxXCkey=1
e6K.wxXCkey=1
_(r,a4K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sellcar/sellcar-success/index.wxml'] = [$gwx5_XC_47, './package/tools/sellcar/sellcar-success/index.wxml'];else __wxAppCode__['package/tools/sellcar/sellcar-success/index.wxml'] = $gwx5_XC_47( './package/tools/sellcar/sellcar-success/index.wxml' );
	;__wxRoute = "package/tools/sellcar/sellcar-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sellcar/sellcar-success/index.js";define("package/tools/sellcar/sellcar-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../../requests/request.js")),r=i(require("../../../../utils/debounce.js")),n=i(require("../../../../service/user.js")),s=i(require("../../../../utils/dayjs.js"));function i(e){return e&&e.__esModule?e:{default:e}}Page({data:{navigationBarHeight:0,navData:{blackShare:"https://z.autoimg.cn/miniprogram_service/wxapp/articles/series-share.png",background:"transparent",theme:"black",color:"#000000"},cclid:0,seriesid:0,buydate:"",buyNum:0,frateInfo:null,type:0,title:"提交成功",subtitle:"稍后会有商家与您联系，您可以先去别处逛逛",carcaluationInfo:null},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_valuation_result_pv",e),this.setData({cclid:e.cclid?parseInt(e.cclid):0,buydate:e.buydate?e.buydate:0,seriesid:e.seriesid?parseInt(e.seriesid):0},(function(){t.getBaseData()}))},onReady:function(){this.setData({navigationBarHeight:getApp().globalData.navigationBarHeight})},onPageScroll:function(e){var t=e.scrollTop;t>20&&this.setData({"navData.background":"#FFFFFF"}),t<=20&&this.setData({"navData.background":"transparent"})},cancelOrderClick:(0,r.default)((function(){var e=this.data.cclid;wx.showModal({title:"确定不卖了嘛",content:"关闭后将取消检测报价特权。不如再等等，很快就会有商家接单哦~",success:function(t){t.confirm&&this.cancelFun(e)}})}),300),cancelFun:function(r){var s=this;return t(e().mark((function t(){var i,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,i=n.default.getUser(),e.next=4,a.default.sellingSetCaluationCancel({data:{_appid:"lightapp",cause:1,ucuserauth:i?i.session:"",cclid:r}});case 4:u=e.sent,s.getBaseData(),console.log(u.result),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(0),console.error(e.t0);case 12:case"end":return e.stop()}}),t,null,[[0,9]])})))()},getBaseData:function(){var r=this;return t(e().mark((function t(){var n,i,u,c,l,o,d,p,f,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=null,i=null,u=0,c=r.data,l=c.buydate,o=c.seriesid,d=o,e.prev=3,e.next=6,a.default.sellingGetSeriesoFrate({data:{_appid:"2sc",seriesid:d}});case 6:if(p=e.sent,f=(0,s.default)().diff(l,"year")+1,p.result){e.next=10;break}return e.abrupt("return");case 10:(i=p.result.filter((function(e){return e.year===f}))[0]).keeprateFormat="".concat((100*i.keeprate).toFixed(0),"%"),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(3),console.error(e.t0);case 17:return e.prev=17,e.next=20,a.default.sellingGetMarketQuotations({data:{_appid:"lightapp",seriesid:d}});case 20:v=e.sent,u=v.result.buynum,e.next=27;break;case 24:e.prev=24,e.t1=e.catch(17),console.error(e.t1);case 27:r.setData({buyNum:u,frateInfo:i,carcaluationInfo:n});case 28:case"end":return e.stop()}}),t,null,[[3,14],[17,24]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/sellcar/sellcar-success/index.js'});require("package/tools/sellcar/sellcar-success/index.js");$gwx5_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_48 || [];
function gz$gwx5_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_48=true;
var x=['./package/tools/sway/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sway/index.wxml'] = [$gwx5_XC_48, './package/tools/sway/index.wxml'];else __wxAppCode__['package/tools/sway/index.wxml'] = $gwx5_XC_48( './package/tools/sway/index.wxml' );
	;__wxRoute = "package/tools/sway/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sway/index.js";define("package/tools/sway/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(t){getApp().ah_stat().Page.init()},onShareAppMessage:function(){return{title:"汽车之家-摇号积分查询",imageUrl:"http://www3.autoimg.cn/lightapp/g2/M0B/9B/4C/autohomecar__ChsEkF7d4uCAVRAEAABUCkwER_0888.png"}}});
},{isPage:true,isComponent:true,currentFile:'package/tools/sway/index.js'});require("package/tools/sway/index.js");$gwx5_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_49 || [];
function gz$gwx5_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_49=true;
var x=['./package/tools/sway/result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/sway/result/index.wxml'] = [$gwx5_XC_49, './package/tools/sway/result/index.wxml'];else __wxAppCode__['package/tools/sway/result/index.wxml'] = $gwx5_XC_49( './package/tools/sway/result/index.wxml' );
	;__wxRoute = "package/tools/sway/result/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/sway/result/index.js";define("package/tools/sway/result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{poster:""},onLoad:function(t){this.__options=t,getApp().ah_stat().Page.init()},onReady:function(){var t=this.__options,e=t.poster,o=t.preview;o=o?parseInt(o):1,(e=decodeURIComponent(e))&&this.setData({poster:e,preview:1===o},(function(){o&&wx.previewImage({urls:[e]})}))},onShow:function(){this.data.poster&&wx.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/sway/result/index.js'});require("package/tools/sway/result/index.js");$gwx5_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_50 || [];
function gz$gwx5_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'forwardInfo']],[3,'extInfo']])
Z([3,'guzhi'])
Z(z[0])
Z([3,'page-box'])
Z([1,true])
Z([[7],[3,'navBarBg']])
Z([3,'handlerGobackClick'])
Z([[7],[3,'navBarColor']])
Z(z[4])
Z([3,'nav-bar'])
Z([3,'估值'])
Z([3,'formSubmit'])
Z([3,'select-content'])
Z([[7],[3,'teleValue']])
Z([[7],[3,'showCode']])
Z([3,'valuation'])
Z([3,'appPrivacyPolicy'])
Z(z[4])
Z([3,'9000'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_50=true;
var x=['./package/tools/valuation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_50_1()
var hCL=_v()
_(r,hCL)
if(_oz(z,0,e,s,gg)){hCL.wxVkey=1
var oDL=_mz(z,'interactive-forward',['bizType',1,'extInfo',1],[],e,s,gg)
_(hCL,oDL)
}
var cEL=_n('view')
_rz(z,cEL,'class',3,e,s,gg)
var oFL=_mz(z,'app-navigation',['back',4,'background',1,'bindback',2,'color',3,'home',4,'id',5,'title',6],[],e,s,gg)
_(cEL,oFL)
var lGL=_n('form')
_rz(z,lGL,'bindsubmit',11,e,s,gg)
var aHL=_n('view')
_rz(z,aHL,'class',12,e,s,gg)
var tIL=_v()
_(aHL,tIL)
if(_oz(z,13,e,s,gg)){tIL.wxVkey=1
}
var eJL=_v()
_(aHL,eJL)
if(_oz(z,14,e,s,gg)){eJL.wxVkey=1
}
tIL.wxXCkey=1
eJL.wxXCkey=1
_(lGL,aHL)
_(cEL,lGL)
var bKL=_n('introduce')
_rz(z,bKL,'introduceType',15,e,s,gg)
_(cEL,bKL)
_(r,cEL)
var oLL=_mz(z,'app-privacy-policy',['id',16,'usedCar',1,'zIndex',2],[],e,s,gg)
_(r,oLL)
hCL.wxXCkey=1
hCL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/valuation/index.wxml'] = [$gwx5_XC_50, './package/tools/valuation/index.wxml'];else __wxAppCode__['package/tools/valuation/index.wxml'] = $gwx5_XC_50( './package/tools/valuation/index.wxml' );
	;__wxRoute = "package/tools/valuation/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/valuation/index.js";define("package/tools/valuation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=p(require("../../../utils/cache/cacheutil.js")),i=p(require("../../../service/location.js")),r=p(require("../../../requests/request.js")),s=p(require("../../../utils/util.js")),c=p(require("../../../service/user.js")),o=p(require("../../../utils/dayjs")),u=p(require("../../../utils/debounce.js")),d=require("../../../utils/verify"),l=require("../../../service/complex/activity-helper.js");function p(e){return e&&e.__esModule?e:{default:e}}var h="https://z.autoimg.cn/miniprogram_service/wxapp/share/common/guzhi_def.jpg",f=getApp().globalData,m=f.statusBarHeight,g=f.isIphoneX;function v(e){wx.showToast({title:e,icon:"none",duration:1500})}Page({data:{statusBarHeight:m,isIphoneX:g,navBarBg:"rgba(0,0,0,0)",navBarColor:"#FFFFFF",linkId:"xs_wxapp_9999999999_XCXESCACGZXQY_0000_e3VXhwBr",specInfo:{specId:""},cityInfo:{cityId:110100,cityName:"北京",countyid:0,countyname:""},teleValue:"",mileage:"",isSwitch:!0,date:"",selectedSpec:"",endTime:"",startTime:"",submitName:"客户",submitPhone:"",markerShow:!0,statementChecked:!1,codeValue:"",codeTime:60,showCode:!1,key2:"apisx.",keyT:"com",keyOne:"che168.",forwardInfo:{imageUrlResult:h}},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_valuation_pv",e);var a=e.linkId;a&&(this.data.linkId=a);var n=wx.getStorageSync("valuationSpecId");i.default.getArea().then((function(e){t.setData({"cityInfo.cityId":e.cityid,"cityInfo.cityName":e.cityname},(function(){t.setShareData({selcity:{name:e.cityname}}),parseInt(n)&&t.loadSpecMsg(parseInt(n))}))}))},onReady:function(){var e=this;n.default.get("cachekey.InquName").then((function(t){e.setData({submitName:t})}));var t=this;n.default.get("cachekey.InquPhone").then((function(e){t.setData({teleValue:e})})).catch((function(){n.default.get("cachekey.userphone").then((function(e){if(!e)throw n.default.remove(n.default.USERPHONE),0;t.setData({teleValue:e})})).catch((function(){}))})),this.changeMarker(),this.getStatementChecked()},onShow:function(){var e=this;getApp().ah_stat().pvBegin("my_car_guzhi_detail_pv");var t=this.data,a=t.specInfo,n=t.selectedSpec,i=t.selcity,r=t.cityInfo;n&&(a.specId=parseInt(n.specid),this.setData({specInfo:a},(function(){e.loadSpecMsg(a.specId),wx.setStorageSync("valuationSpecId",a.specId)})),this.data.selectedSpec=""),i&&(parseInt(i.countyid)!==parseInt(r.countyid)&&this.setData({cityInfo:{cityId:i.id,cityName:i.name,countyid:i.countyid,countyname:i.countyname},area:i}),this.data.selcity="",this.setShareData({selcity:i}))},onHide:function(){getApp().ah_stat().pvEnd("my_car_guzhi_detail_pv")},onUnload:function(){getApp().ah_stat().pvEnd("my_car_guzhi_detail_pv")},onShareAppMessage:function(){var e=this.data.forwardInfo,t=s.default.setQueryParam(a(a({},this.options),{},{sendfrom:"wechat"})),n=getApp().globalIsPc(),i=e.title?e.title:"爱车估值- 汽车之家二手车，免费精准估值";return getApp().globalShareAction({title:i,imageUrl:n?h:e.imageUrlResult,path:"/package/tools/valuation/index".concat(t)})},onShareTimeline:function(){var e=this.data.forwardInfo,t=s.default.setQueryParam(a(a({},this.options),{},{sendfrom:"timeline"})).replace("?","");return{title:e.title?e.title:"爱车估值- 汽车之家二手车，免费精准估值",imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/common/guzhi_timeline.jpg",path:"/package/tools/valuation/index".concat(t)}},getCurLocation:function(){var a=this;return t(e().mark((function t(){var n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=wx.getStorageSync("valuationSpecId"),e.prev=1,e.next=4,getLocation();case 4:i=e.sent,console.log(i),a.setData({cityInfo:{cityId:i.id,cityName:i.name,countyid:i.countyid,countyname:i.countyname},area:i},(function(){parseInt(n)&&a.loadSpecMsg(parseInt(n))})),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(1);case 11:case"end":return e.stop()}}),t,null,[[1,9]])})))()},changeMarker:function(){var e=this,t=setTimeout((function(){e.setData({markerShow:!1}),clearTimeout(t)}),3e3)},loadSpecMsg:function(a){var n=this;return t(e().mark((function t(){var i,s,c,o,u,d,l,p,h,f,m,g,v,I;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.data,s=i.specInfo,c=i.teleValue,o={data:{specId:a}},e.prev=2,e.next=5,r.default.getSpecInfoquick(o);case 5:0===(u=e.sent).returncode&&(d=u.result,l=d.seriesinfo,p=l.brandid,h=l.brandname,f=d.seriesname,m=d.specid,g=d.specname,v=d.whiteimg,I=d.seriesid,s.brandId=parseInt(p),s.brandName=h,s.seriesId=parseInt(I),s.seriesName=f,s.specId=parseInt(m),s.specName=g,s.specImg=v,n.setData({specInfo:s},(function(){n.setShareData({specInfo:s}),n.getDate(s.specId),c&&n.isNeedCheckPhone()}))),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(2);case 11:case"end":return e.stop()}}),t,null,[[2,9]])})))()},getDate:function(a){var n=this;return t(e().mark((function t(){var i,s,c,u,d,l,p,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i={data:{specId:a}},e.prev=1,e.next=4,r.default.getAssessmileAgeYear(i);case 4:0===(s=e.sent).returncode&&(c=s.result.result,u=c.buydate,d=c.mileage,l=(0,o.default)().format("YYYY-MM"),u=u.substring(0,u.length-3),p=u.split("-"),h="".concat(p[0]-1,"-").concat(p[1]),n.setData({date:u,mileage:d,endTime:l,startTime:h}),n.setShareData({date:u})),e.next=10;break;case 8:e.prev=8,e.t0=e.catch(1);case 10:case"end":return e.stop()}}),t,null,[[1,8]])})))()},selectCity:(0,u.default)((function(){wx.navigateTo({url:"/view/city/index"})}),300),handleSelectTap:(0,u.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=spec&extentName=203040"})}),300),handleInputTele:function(e){var t=this,a=this.data.specInfo,n=a.seriesId,i=a.specId,r=e.detail.value;r=this.validateNumber(r),this.setData({teleValue:r},(function(){11===r.length&&n&&i&&t.isNeedCheckPhone()}))},handleInputCode:function(e){var t=e.detail.value;this.setData({codeValue:t})},validateNumber:function(e){return e.replace(/\D/g,"")},handleInputMileage:function(e){var t,a=e.detail.value;t=/^(\d?)+(\.\d{0,2})?$/.test(a)&&a<100&&"0.00"!=a&&"0000"!=a?a:a.substring(0,a.length-1),this.setData({mileage:t})},bindDateChange:function(e){this.setData({date:e.detail.value}),this.setShareData({date:e.detail.value})},handleDeletTele:function(){this.setData({teleValue:""}),(0,d.clearCountDown)(this)},handleSwitch:function(){var e=this.data.isSwitch;this.setData({isSwitch:!e})},formSubmit:(0,u.default)(function(){var a=t(e().mark((function t(a){var i,r,o,u,p,h,f,m,g,I,y,k,b,x,w,S,_,D,C,N=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.detail.value,r=i.date,o=i.mileage,u=i.tele,p=this.data,h=p.linkId,f=p.specInfo,m=f.seriesId,g=f.specId,f.brandId,I=p.cityInfo.cityId,y=p.submitName,k=p.teleValue,b=p.isSwitch,p.area,p.key2,p.keyOne,p.keyT,x=this.data.specInfo,w=s.default.regExpPhone(u),x.specId){e.next=7;break}return v("请选择车型"),e.abrupt("return");case 7:if(""!=r){e.next=10;break}return v("请选择时间"),e.abrupt("return");case 10:if(!(""==o||0==o||o<0||o>100)){e.next=13;break}return v("请输入行程里程"),e.abrupt("return");case 13:if(!w){e.next=16;break}return v(w),e.abrupt("return");case 16:if(!this.data.showCode||this.data.codeValue){e.next=19;break}return v("请输入验证码"),e.abrupt("return");case 19:if(this.data.statementChecked){e.next=22;break}return getApp().privacyPopup((function(){N.setData({statementChecked:!0}),N.formSubmit(a)})),e.abrupt("return");case 22:if(!this.data.showCode){e.next=34;break}return e.prev=23,e.next=26,(0,d.smsValidateCodeV2)(u,this.data.codeValue);case 26:if(e.sent){e.next=30;break}return v("验证码不正确"),e.abrupt("return");case 30:e.next=34;break;case 32:e.prev=32,e.t0=e.catch(23);case 34:getApp().ah_stat().Event.stat("evt","click","auto_link_send_click",{linkid:h||"xs_wxapp_9999999999_ZFBBJ—BY1_0000_6jYkGsm4",seriesid:m,specid:g}),n.default.put(n.default.InquPhone,k,-1),S=s.default.encode64(k),_={data:{seriesid:m,specid:g,cityid:I,dealerId:"",linkid:h,userName:y,phoneNum:S,keyext:getApp().inquiryKeyExt7(),keyExt4:getApp().inquiryKeyExt4(),openid:getApp().globalData.openid,userid:c.default.getUser()?c.default.getUser().userid:0,appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,keyTypeId:11,checkzh:1,type:1}},(D=getApp().inquiryPhoneEncrypted(k))&&(_.data.mobilePhoneEncrypted=D),(0,l.completeTaskClick)(this,19),b?this._inquiry(_,k):(C=s.default.setQueryParam({brandid:x.brandId,brandname:x.brandName,seriesid:x.seriesId,seriesName:x.seriesName,specid:x.specId,specName:x.specName,mileage:o,linkId:h,date:r}),(0,d.clearCountDown)(this),wx.navigateTo({url:"/package/tools/valuation/valuation-success/index".concat(C)}));case 42:case"end":return e.stop()}}),t,this,[[23,32]])})));return function(e){return a.apply(this,arguments)}}(),300),_inquiry:function(a,n){var i=this;return t(e().mark((function t(){var n,c,o,u,l,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=i.data,c=n.date,o=n.linkId,u=n.mileage,l=i.data.specInfo,e.prev=2,e.next=5,r.default.selinquiryBySpecId(a);case 5:e.next=9;break;case 7:e.prev=7,e.t0=e.catch(2);case 9:return e.prev=9,p=s.default.setQueryParam({brandid:l.brandId,brandname:l.brandName,seriesid:l.seriesId,seriesName:l.seriesName,specid:l.specId,specName:l.specName,mileage:u,linkId:o,date:c}),i.resetIcs(),(0,d.clearCountDown)(i),wx.navigateTo({url:"/package/tools/valuation/valuation-success/index".concat(p)}),e.finish(9);case 15:case"end":return e.stop()}}),t,null,[[2,7,9,15]])})))()},isNeedCheckPhone:function(){var a=this;return t(e().mark((function t(){var n,i,r,s,o,u,l,p,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data,i=n.specInfo,r=i.seriesId,s=i.specId,o=n.specInfo,u=n.cityInfo.cityid,l=n.submit_name,p=n.teleValue,n.show_pwd,console.log("specInfospecInfo",o),e.prev=2,e.next=5,(0,d.smsIcsCode)({source:"smallapp",memberId:c.default.getUser()?c.default.getUser().userid:0,seriesList:"".concat(r),specList:"".concat(s),userName:l,phone:p,cid:u});case 5:h=e.sent,a.setData({showCode:h,checkIcsEnd:!0}),e.next=13;break;case 9:e.prev=9,e.t0=e.catch(2),console.error("校验",e.t0),a.setData({showCode:!0,checkIcsEnd:!0});case 13:case"end":return e.stop()}}),t,null,[[2,9]])})))()},resetIcs:function(){this.isNeedCheckPhone()},statementTap:function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})},handlePriClick:function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://m.che168.com/html/declaration202210.html"))})},onPageScroll:function(e){var t=this.data,a=t.navBarBg,n=t.navBarColor;e.scrollTop>=30?(a="rgba(255,255,255,1)",n="#000000"):(a="rgba(0,0,0,0)",n="#FFFFFF"),this.setData({navBarBg:a,navBarColor:n})},statementCheckTap:function(){this.setData({statementChecked:!this.data.statementChecked})},getStatementChecked:function(){var a=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,d.getPrivacyConfig)();case 3:n=e.sent,a.setData({statementChecked:n}),e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:case"end":return e.stop()}}),t,null,[[0,7]])})))()},getCodeTap:function(){var e=s.default.regExpPhone(this.data.teleValue);e?v(e):(0,d.smsSendCodeV2)(this,{keyName:"codeTime",mobile:this.data.teleValue})},setShareData:function(e){var t=this.data.forwardInfo;t.title="爱车估值- 汽车之家二手车，免费精准估值",t.extInfo||(t.extInfo={}),e.selcity&&(t.extInfo.cityName=e.selcity.name),e.specInfo&&(t.extInfo.specName=e.specInfo.seriesName+" "+e.specInfo.specName),e.date&&(t.extInfo.date=e.date),this.setData({forwardInfo:t})}});
},{isPage:true,isComponent:true,currentFile:'package/tools/valuation/index.js'});require("package/tools/valuation/index.js");$gwx5_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_51 || [];
function gz$gwx5_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-box'])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'handlerGobackClick'])
Z([3,'#000000'])
Z([3,'black'])
Z([3,'估值'])
Z([[2,'?:'],[[6],[[7],[3,'priceList']],[3,'length']],[[7],[3,'priceList']],[[4],[[5],[[5],[[5],[1,'暂无报价']],[1,'暂无报价']],[1,'暂无报价']]]])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_51=true;
var x=['./package/tools/valuation/valuation-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_51_1()
var oNL=_n('view')
_rz(z,oNL,'class',0,e,s,gg)
var cPL=_mz(z,'app-navigation',['back',1,'background',1,'bindback',2,'color',3,'iconTheme',4,'title',5],[],e,s,gg)
_(oNL,cPL)
var hQL=_n('slideCard')
_rz(z,hQL,'priceList',7,e,s,gg)
_(oNL,hQL)
var fOL=_v()
_(oNL,fOL)
if(_oz(z,8,e,s,gg)){fOL.wxVkey=1
}
fOL.wxXCkey=1
_(r,oNL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/valuation/valuation-success/index.wxml'] = [$gwx5_XC_51, './package/tools/valuation/valuation-success/index.wxml'];else __wxAppCode__['package/tools/valuation/valuation-success/index.wxml'] = $gwx5_XC_51( './package/tools/valuation/valuation-success/index.wxml' );
	;__wxRoute = "package/tools/valuation/valuation-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/valuation/valuation-success/index.js";define("package/tools/valuation/valuation-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/defineProperty"),i=u(require("../../../../utils/cache/cacheutil.js")),n=u(require("../../../../requests/request.js")),r=u(require("../../../../service/location.js")),s=u(require("../../../../utils/debounce.js")),c=u(require("../../../../service/user.js")),d=u(require("../../../../utils/aes.js"));function u(e){return e&&e.__esModule?e:{default:e}}var o=getApp().globalData.isIphoneX;Page({data:a(a(a(a(a(a(a(a(a({isIphoneX:o,linkId:"",priceList:[],brandid:0,seriesid:0,seriesName:"",specid:0,specName:"",date:"",mileage:""},"specid",""),"carImg",""),"area",""),"selcity",""),"checkcar",!0),"carsInfo",[{isLight:!1,key:"5",value:"急售"},{isLight:!1,key:"10",value:"无事故"},{isLight:!1,key:"15",value:"一手车"},{isLight:!1,key:"20",value:"手续齐全"},{isLight:!1,key:"25",value:"公户车"},{isLight:!1,key:"30",value:"有抵押"}]),"key2","apisx."),"keyT","com"),"keyOne","che168."),onLoad:function(e){var t=this;this.data.linkId=e.linkId||"",getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_valuation_result_pv");var a=e.date,i=e.mileage,n=e.brandid,s=e.seriesid,c=e.seriesName,d=e.specid,u=e.specName;a=a.replace("-","年"),r.default.getArea().then((function(r){t.setData({seriesName:c,specName:u,seriesid:s,brandid:n,mileage:i,specid:d,date:a,area:r}),t.getDate(e)}))},onShow:function(){var e=this;i.default.get(i.default.USERPHONE).then((function(t){e.setData({submitPhone:t})})).catch((function(t){i.default.get(i.default.InquPhone).then((function(t){e.setData({submitPhone:t})}))}))},getCurLocation:function(a){var i=this;return t(e().mark((function t(){var n,s,c,d,u,o,l,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.date,s=a.mileage,c=a.brandid,d=a.seriesid,u=a.seriesName,o=a.specid,l=a.specName,e.prev=1,e.next=4,r.default.getArea();case 4:p=e.sent,i.setData({seriesName:u,specName:l,seriesid:d,brandid:c,mileage:s,specid:o,date:n,area:p}),i.getDate(a),e.next=11;break;case 9:e.prev=9,e.t0=e.catch(1);case 11:case"end":return e.stop()}}),t,null,[[1,9]])})))()},handleBack:function(){wx.navigateBack({delta:1})},getDate:function(a){var i=this;return t(e().mark((function t(){var r,s,c,d,u,o,l,p,h,f,g,v,m,k;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.date,s=a.mileage,c=a.specid,d=i.data.area,u=d.provinceid,o=d.cityid,l={data:{specid:c,firstregtime:r,pid:u,cid:o,mileage:s*=1e4}},e.prev=4,e.next=7,n.default.getSpecAutoassess(l);case 7:0===(p=e.sent).returncode&&(h=p.result.result,f=h.conditiona,g=h.conditionb,v=h.conditionc,m=h.url,(k=[]).push(v),k.push(g),k.push(f),k.map((function(e,t){var a=e.split("-");k[t]="".concat(a[0],"-").concat(a[2])})),i.setData({priceList:k,carImg:m})),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(4);case 13:case"end":return e.stop()}}),t,null,[[4,11]])})))()},selCarCity:(0,s.default)((function(e){wx.navigateTo({url:"/view/city/index"})}),300),checkCarChange:function(e){this.setData({checkcar:e.detail.value})},selTags:(0,s.default)((function(e){var t=e.currentTarget.dataset,a=t.index,i=t.item,n=this.data.carsInfo.map((function(e,t){return t===parseInt(a)&&(e.isLight=!i.isLight),e}));this.setData({carsInfo:n})}),300),handleAddCaluation:(0,s.default)((function(e){var t=this.data,a=t.linkId,i=t.brandid,n=t.seriesid,r=t.specid,s=t.area,u=(t.date,t.mileage),o=(t.selcity,t.checkcar),l=t.carsInfo,p=t.submitPhone,h=t.key2,f=t.keyOne,g=t.keyT,v=c.default.getUser(),m=(l.filter((function(e){return e.isLight})).map((function(e){return e.key})).join(","),v&&v.phone?v.phone:p),k=(d.default.AES.encrypt(m,d.default.enc.Utf8.parse("".concat(h).concat(f).concat(g)),{iv:d.default.enc.Utf8.parse("0000000000000000"),mode:d.default.mode.CBC,padding:d.default.pad.Pkcs7}).toString(),{memberid:v?v.userid:0,pid:s.provinceid,cid:s.cityid,aid:s.countyid,mobile:v&&v.phone?v.phone:p,brandid:i,seriesid:n,specid:r,mileage:String(u),sessionid:getApp().globalData.openid||0,carpid:s.provinceid,carcid:s.cityid,checkcar:o?10:0,appKey:getApp().globalData.inquiryAppKey,linkId:a,keyExt4:getApp().inquiryKeyExt4(),keySupplyBusinessId:"44"}),b=getApp().inquiryPhoneEncrypted(k.mobile);b&&(k.mobilePhoneEncrypted=b),this._handleAddCalation(k)})),_handleAddCalation:function(a){return t(e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{type:1,linkid:a.linkId,specid:a.specid,seriesid:a.seriesid})}catch(e){}if(a.mobile){e.next=4;break}return wx.navigateTo({url:"/view/login/login?noauth=1"}),e.abrupt("return");case 4:if(a.carpid&&a.carcid){e.next=7;break}return wx.showToast({icon:"none",title:"请先选择车辆所在地"}),e.abrupt("return");case 7:if(a.checkcar){e.next=10;break}return wx.showToast({icon:"none",title:"请勾同意上门检测"}),e.abrupt("return");case 10:return e.prev=10,e.next=13,n.default.addScbCaluation({data:a});case 13:if(0===(i=e.sent).returncode){e.next=16;break}throw i;case 16:e.next=20;break;case 18:e.prev=18,e.t0=e.catch(10);case 20:return e.prev=20,wx.navigateTo({url:"/package/tools/c1-result/index?specid=".concat(a.specid,"&phone=").concat(a.mobile)}),e.finish(20);case 23:case"end":return e.stop()}}),t,null,[[10,18,20,23]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/valuation/valuation-success/index.js'});require("package/tools/valuation/valuation-success/index.js");