var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/components/floating/floating',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/components/loading/loading',{"component":true,"usingComponents":{"popup":"../popup/popup"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/components/popup/popup',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/components/sign-dialog/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/add-address/add-address',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/book-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/feeds/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/follow-guide/follow-guide',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/help-error-cases/help-error-cases',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/interact-task/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/invite-friend/invite-friend',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/living-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/major-book-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/major-live-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/my-reward/my-reward',{"component":true,"usingComponents":{"popup":"../../../components/popup/popup","add-address":"../add-address/add-address"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/small-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/upload-img/upload-img',{"component":true,"usingComponents":{"live-loading":"../../../components/loading/loading"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/video-group/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/index',{"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"popup":"../components/popup/popup","user-info":"/pages/common-components/user-info/user-info","subscribe-guider":"/pages/common-components/subscribe-guider/index","living-video":"./components/living-video/index","major-live-video":"./components/major-live-video/index","major-book-video":"./components/major-book-video/index","book-video":"./components/book-video/index","dialog-dong-dong":"./components/dialog-dong-dong/dialog-dong-dong","video-group":"./components/video-group/index","feeds":"./components/feeds/index","upload-img":"./components/upload-img/upload-img","follow-guide":"./components/follow-guide/follow-guide","my-reward":"./components/my-reward/my-reward","invite-friend":"./components/invite-friend/invite-friend","floating":"../components/floating/floating","help-error-cases":"./components/help-error-cases/help-error-cases","interact-task":"./components/interact-task/index","small-video":"./components/small-video/index","nav-bar":"../../../components/nav-bar/nav-bar","sign-dialog":"../components/sign-dialog/index"},"componentPlaceholder":{"user-info":"view","subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/common/toast/toast',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-center/index',{"component":true,"usingComponents":{"exchange-item":"../exchange-item/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-history-item/index',{"component":true,"usingComponents":{"popup":"../../../components/popup/popup","exchange-success":"../exchange-success/index","fail-common":"../fail-common/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-history/index',{"component":true,"usingComponents":{"exchange-history-item":"../exchange-history-item/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-success/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/fail-common/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/red-envelopes/red-envelopes',{"component":true,"usingComponents":{"popup":"./../../../components/popup/popup","exchange-center":"../exchange-center/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/rule-reward/rule-reward',{"component":true,"usingComponents":{"popup":"./../../../components/popup/popup","exchange-history":"../exchange-history/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/sign-in/sign-in',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/task/task',{"component":true,"usingComponents":{"popup":"../../../components/popup/popup","toast":"../../common/toast/toast"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/index',{"navigationBarTitleText":"签到领红包","usingComponents":{"rule-reward":"./components/rule-reward/rule-reward","red-envelopes":"./components/red-envelopes/red-envelopes","sign-in":"./components/sign-in/sign-in","task":"./components/task/task","custom-toast":"./common/toast/toast","popup":"../components/popup/popup","sign-dialog":"../components/sign-dialog/index","subscribe-guider":"/pages/common-components/subscribe-guider/index","exchange-success":"./components/exchange-success/index","fail-common":"./components/fail-common/index"},"componentPlaceholder":{"subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/join-group/index',{"navigationBarTitleText":"加入社群","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("pages/video_channel/index/index",["common/modal/modal","common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/video_channel/interact-task/index",["common/modal/modal","common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11 || [];
__WXML_GLOBAL__.ops_set.$gwx11=z;
__WXML_GLOBAL__.ops_init.$gwx11=true;
var nv_require=function(){var nnm={"m_./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml:preHandle":np_0,"m_./pages/video_channel/index/components/feeds/index.wxml:feedsHandle":np_1,"m_./pages/video_channel/index/components/major-live-video/index.wxml:majorLiveHandle":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml']={};
f_['./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml']['preHandle'] =nv_require("m_./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml:preHandle");
function np_0(){var nv_module={nv_exports:{}};var nv_formateDateTime = (function (nv_time){var nv_date = nv_getDate(+(nv_time * 1000));var nv_y = nv_date.nv_getFullYear();var nv_m = nv_date.nv_getMonth() + 1;var nv_d = nv_date.nv_getDate();var nv_h = nv_date.nv_getHours();var nv_mu = nv_date.nv_getMinutes();nv_m = nv_m < 10 ? "0" + nv_m:nv_m;nv_d = nv_d < 10 ? "0" + nv_d:nv_d;nv_h = nv_h < 10 ? "0" + nv_h:nv_h;nv_mu = nv_mu < 10 ? "0" + nv_mu:nv_mu;return(nv_m + '.' + nv_d + ' ' + nv_h + ':' + nv_mu)});nv_module.nv_exports = ({nv_formateDateTime:nv_formateDateTime,});return nv_module.nv_exports;}

f_['./pages/video_channel/index/components/feeds/index.wxml']={};
f_['./pages/video_channel/index/components/feeds/index.wxml']['feedsHandle'] =nv_require("m_./pages/video_channel/index/components/feeds/index.wxml:feedsHandle");
function np_1(){var nv_module={nv_exports:{}};var nv_dealPrice = (function (nv_price){return(('' + Number(nv_price || 0).nv_toFixed(2)).nv_split('.'))});nv_module.nv_exports = ({nv_dealPrice:nv_dealPrice,});return nv_module.nv_exports;}

f_['./pages/video_channel/index/components/major-live-video/index.wxml']={};
f_['./pages/video_channel/index/components/major-live-video/index.wxml']['majorLiveHandle'] =nv_require("m_./pages/video_channel/index/components/major-live-video/index.wxml:majorLiveHandle");
function np_2(){var nv_module={nv_exports:{}};var nv_dealPrice = (function (nv_price){return(Number)(nv_price).nv_toFixed(2)});nv_module.nv_exports = ({nv_dealPrice:nv_dealPrice,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx11();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/api/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e};exports.unifyRequestPromise=function(o,r){return new Promise(function(s,a){(0,t.request)({url:r.url||n,method:r.method||"GET",eidReport:r.eidReport,color:r.color,verifyCode:r.verifyCode,data:e({appid:"hot_channel",functionId:o,sign:"",client:"wh5",clientVersion:"1.0.0",t:Date.now(),body:JSON.stringify(r.data||{})},i),channel:"http-direct"}).then(function(e){var t=e.body;s(t)}).catch(function(e){console.log("在调用color网关时遇到错误:",e,e.message),a({message:e.message})})})};var t=require("../../../common/request/request"),n="https://api.m.jd.com/client.action",o=getApp()||{},r=o.systemInfo||{},i={loginType:11,loginWQBiz:"livemkt",channel:"http-direct",clientType:"wxapp",client:"ios"==r.platform?"apple":"android",clientVersion:o.version||"",build:"",osVersion:r.system||"",screen:r.screenWidth+"*"+r.screenHeight||"",networkType:o.networkType||"",partner:"",forcebot:"",d_brand:r.brand||"",d_model:r.model||"",d_name:"",lang:r.language||"",wifiBssid:"",scope:""};
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/api/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/api/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(n){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];return new Promise(function(s,u){(0,o.unifyRequestPromise)("miniCenter_videoFans_addAddress",{data:n}).then(function(o){var u=o||{},d=u.code,c=void 0===d?1:d,m=u.subCode,g=void 0===m?1:m,f=u.message,v=void 0===f?"":f;if(0==c)if(0==g)s(0);else if(1008==g&&t){var l={isNeedOfficialPin:!0,navBackType:"navigateBack",loginColor:{biz:"livemkt",dpin:0}};r.doLogin(l).then(function(){return s(e(n,!1))}).catch(function(){return s("用户未登录")})}else(0,a.umpBiz)({bizid:1489,operation:29,result:400,message:"AddAdressError："+(0,i.convertToString)({code:c,message:v,subCode:g,params:n})}),s(v||"提交失败，再试试~");else(0,a.umpBiz)({bizid:1489,operation:29,result:500,message:"AddAdressError："+(0,i.convertToString)({code:c,message:v,subCode:g,params:n})}),s("提交失败，再试试")}).catch(function(e){(0,a.umpBiz)({bizid:1489,operation:29,result:404,message:"AddAdressError："+(0,i.convertToString)({error:(0,i.getCodeAndMessage)(e),params:n})}),s("提交失败，再试试!~")})})}function n(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];return new Promise(function(s,u){(0,o.unifyRequestPromise)("miniCenter_videoFans_getReward",{data:e}).then(function(o){var u=o||{},d=u.code,c=void 0===d?1:d,m=u.subCode,g=void 0===m?1:m,f=u.message,v=void 0===f?"":f,l=u.data,p=void 0===l?{}:l;if(0==c)if(1008==g&&t){var b={isNeedOfficialPin:!0,navBackType:"navigateBack",loginColor:{biz:"livemkt",dpin:0}};r.doLogin(b).then(function(){return s(n(e,!1))}).catch(function(){(0,a.umpBiz)({bizid:1489,operation:22,result:g,message:"DrawReward未登录："+(0,i.convertToString)({data:p,subCode:g,message:v,params:e})}),s("用户未登录")})}else 0==g&&(0,i.isObjectNotNull)(p)?(s({data:p,subCode:g}),(0,a.umpBiz)({bizid:1489,operation:22,result:0,message:"DrawRewardData："+(0,i.convertToString)({data:p,params:e})})):1014==g?((0,a.umpBiz)({bizid:1489,operation:22,result:1014,message:"DrawRewardData："+(0,i.convertToString)({data:p,subCode:g,params:e})}),s({data:p,subCode:g})):((0,a.umpBiz)({bizid:1489,operation:22,result:g,message:"DrawRewardError："+(0,i.convertToString)({data:p,subCode:g,message:v,params:e})}),s(v||"网络拥挤，请稍后再试~"));else(0,a.umpBiz)({bizid:1489,operation:22,result:500,message:"DrawRewardError："+(0,i.convertToString)({data:p,code:c,subCode:g,message:v,params:e})}),s("网络拥挤，请稍后再试")}).catch(function(n){(0,a.umpBiz)({bizid:1489,operation:22,result:404,message:"DrawRewardError："+(0,i.convertToString)({error:(0,i.getCodeAndMessage)(n),params:e})}),s("网络拥挤，请稍后再试！~")})})}function t(e){var n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];return new Promise(function(s,u){(0,o.unifyRequestPromise)("miniCenter_videoFans_assist",{data:e}).then(function(o){var u=o||{},d=u.code,c=void 0===d?1:d,m=u.subCode,g=void 0===m?1:m,f=u.message,v=void 0===f?"":f;if(0==c)if(1008==g&&n){var l={isNeedOfficialPin:!0,navBackType:"navigateBack",loginColor:{biz:"livemkt",dpin:0}};r.doLogin(l).then(function(){return s(t(e,!1))}).catch(function(){(0,a.umpBiz)({bizid:1489,operation:23,result:1008,message:"doAssitTaskLogin："+(0,i.convertToString)({message:v,subCode:g,params:e})}),s("用户未登录")})}else 0==g?s(0):((0,a.umpBiz)({bizid:1489,operation:23,result:g,message:"doAssitTaskError："+(0,i.convertToString)({message:v,subCode:g,params:e})}),s(v||"助力失败，请稍后再试~"));else(0,a.umpBiz)({bizid:1489,operation:23,result:500,message:"doAssitTaskError："+(0,i.convertToString)({code:c,message:v,subCode:g,params:e})}),s("助力失败，请稍后再试")}).catch(function(n){(0,a.umpBiz)({bizid:1489,operation:23,result:404,message:"doAssitTaskError："+(0,i.convertToString)({error:(0,i.getCodeAndMessage)(n),params:e})}),s("助力失败，请稍后再试!~")})})}Object.defineProperty(exports,"__esModule",{value:!0});var i=require("../common/object"),o=require("./api"),r=function(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}(require("../../../common/login/login")),a=require("../../../common/fe_report/usability");exports.default={drawReward:n,doAssitTask:t,getAssitInfo:function(e){return(0,o.unifyRequestPromise)("miniCenter_videoFans_fissionGuestHome",{data:e})},getInviteInfo:function(e){return new Promise(function(n,t){(0,o.unifyRequestPromise)("miniCenter_videoFans_fissionHome",{data:e}).then(function(t){var o=t||{},r=o.code,s=void 0===r?1:r,u=o.subCode,d=void 0===u?1:u,c=o.message,m=void 0===c?"":c,g=o.data,f=void 0===g?{}:g;0==s?0==d&&(0,i.isObjectNotNull)(f)?n(f):((0,a.umpBiz)({bizid:1489,operation:25,result:200,message:"getInviteInfoError："+(0,i.convertToString)({code:s,message:m,subCode:d,data:f,params:e})}),n(m||"助力活动网络拥挤，请稍后再试~")):((0,a.umpBiz)({bizid:1489,operation:25,result:500,message:"getInviteInfoError："+(0,i.convertToString)({code:s,message:m,subCode:d,data:f,params:e})}),n("助力活动网络拥挤，请稍后再试"))}).catch(function(t){(0,a.umpBiz)({bizid:1489,operation:25,result:404,message:"getInviteInfoError："+(0,i.convertToString)({error:(0,i.getCodeAndMessage)(t),params:e})}),n("助力活动网络拥挤，请稍后再试！~")})})},getFloatingInfo:function(e){return new Promise(function(n,t){(0,o.unifyRequestPromise)("miniCenter_videoFans_floating",{data:e}).then(function(t){var o=t||{},r=o.code,s=void 0===r?1:r,u=o.subCode,d=void 0===u?1:u,c=o.message,m=o.data,g=void 0===m?{}:m;0==s&&0==d&&(0,i.isObjectNotNull)(g)?(n(g),(0,a.umpBiz)({bizid:1489,operation:21,result:0,message:"FloatingData："+(0,i.convertToString)({data:g,params:e})})):(n(0),(0,a.umpBiz)({bizid:1489,operation:21,result:9998,message:"FloatingError："+(0,i.convertToString)({code:s,data:g,params:e,subCode:d,message:c})}))}).catch(function(t){n(99),(0,a.umpBiz)({bizid:1489,operation:21,result:9999,message:"FloatingError："+(0,i.convertToString)({params:e,error:(0,i.getCodeAndMessage)(t)})})})})},getRewardDetailList:function(e){return new Promise(function(n,t){(0,o.unifyRequestPromise)("miniCenter_videoFans_rewardDetail",{data:e}).then(function(t){var o=t||{},r=o.code,s=void 0===r?1:r,u=o.subCode,d=void 0===u?1:u,c=o.message,m=void 0===c?"":c,g=o.data,f=void 0===g?[]:g;0==s?0==d&&f?f.length?((0,a.umpBiz)({bizid:1489,operation:26,result:0,message:"RewardListData："+(0,i.convertToString)({data:f,params:e})}),n(f)):((0,a.umpBiz)({bizid:1489,operation:26,result:999,message:"RewardListData："+(0,i.convertToString)({data:f,params:e})}),n(0)):((0,a.umpBiz)({bizid:1489,operation:26,result:d,message:"RewardListData："+(0,i.convertToString)({data:f,subCode:d,message:m,params:e})}),n(m||"网络异常，请稍后再试试~")):((0,a.umpBiz)({bizid:1489,operation:26,result:500,message:"RewardListError："+(0,i.convertToString)({data:f,code:s,subCode:d,message:m,params:e})}),n("网络异常，请稍后再试试"))}).catch(function(t){(0,a.umpBiz)({bizid:1489,operation:26,result:404,message:"RewardListError："+(0,i.convertToString)({error:(0,i.getCodeAndMessage)(t),params:e})}),n("网络异常，请稍后再试试!~")})})},getFansActivityInfo:function(e){return new Promise(function(n,t){(0,o.unifyRequestPromise)("miniCenter_videoFans_activityHome",{data:e}).then(function(t){var o=t||{},r=o.code,s=void 0===r?1:r,u=o.subCode,d=void 0===u?1:u,c=o.message,m=void 0===c?"":c,g=o.data,f=void 0===g?{}:g;0==s?0==d?f.isRisk||null==f.isRisk?((0,a.umpBiz)({bizid:1489,operation:27,result:9090,message:"ActivityRisk："+(0,i.convertToString)({data:f,message:m,subCode:d,params:e})}),n("活动被挤爆啦，请稍后再试")):(0,i.isObjectNotNull)(f)?n({data:f,subCode:d}):((0,a.umpBiz)({bizid:1489,operation:27,result:9e3,message:"ActivityError："+(0,i.convertToString)({data:f,code:s,subCode:d,message:m,params:e})}),n("活动数据异常")):1008==d?n({data:f,subCode:d}):((0,a.umpBiz)({bizid:1489,operation:27,result:400,message:"ActivityError："+(0,i.convertToString)({data:f,code:s,subCode:d,message:m,params:e})}),n(m||"活动网络拥挤，请稍后再试~")):((0,a.umpBiz)({bizid:1489,operation:27,result:500,message:"ActivityError："+(0,i.convertToString)({data:f,code:s,subCode:d,message:m,params:e})}),n("活动网络拥挤，请稍后再试"))}).catch(function(t){(0,a.umpBiz)({bizid:1489,operation:27,result:404,message:"ActivityError："+(0,i.convertToString)({error:(0,i.getCodeAndMessage)(t),params:e})}),n("活动网络拥挤，请稍后再试!~")})})},uploadImage:function(e,n){return(0,o.unifyRequestPromise)("miniCenter_videoFans_upload",{data:{image:e,endTime:n},method:"POST"})},authFansRes:function(e){return(0,o.unifyRequestPromise)("videoFansOcrAuthFans",{data:e})},queryAlertConfig:function(e){return(0,o.unifyRequestPromise)("chennelCenterQueryAlertConfig",{data:e})},saveReservInfo:function(e){return(0,o.unifyRequestPromise)("chennelCenterSaveLiveInfo",{data:{liveInfo:e},method:"POST"})},getLiveVideoList:function(e){return(0,o.unifyRequestPromise)("channnelCenter_getLiveChannels",{data:e})},getBookVideoList:function(e){return(0,o.unifyRequestPromise)("channnelCenter_getBookInfos",{data:e})},saveLiveInfos:function(e){return(0,o.unifyRequestPromise)("channnelCenter_saveLiveInfos",{data:e,method:"POST"})},saveBookInfos:function(e){return(0,o.unifyRequestPromise)("channnelCenter_saveBookInfos",{data:e,method:"POST"})},getGroupInfo:function(e){return(0,o.unifyRequestPromise)("channnelCenter_getGroupInfo",{data:e})},getFeedsData:function(e){return(0,o.unifyRequestPromise)("channnelCenter_getProductFeed",{data:e,eidReport:!0,color:!0,verifyCode:"edbca"})},addAddress:e,getChannelQueryHb:function(e){return(0,o.unifyRequestPromise)("channelQueryHbInfo",{data:e})},getChannelTaskList:function(e){return(0,o.unifyRequestPromise)("channelQueryTaskList",{data:e})},doChannelDoTask:function(e){return(0,o.unifyRequestPromise)("channelTaskDoTask",{data:e,method:"POST"})},getRedPacketList:function(e){return(0,o.unifyRequestPromise)("channelTaskQueryExchangeTaskList",{data:e,method:"POST"})},doExchange:function(e){return(0,o.unifyRequestPromise)("channelTaskDoExchange",{data:e,method:"POST"})},queryExchangeRecord:function(e){return(0,o.unifyRequestPromise)("channelTaskQueryExchangeRecord",{data:e,method:"POST"})},turnOffTip:function(e){return(0,o.unifyRequestPromise)("channnelTask_signNotice",{data:e,method:"POST"})},querySignList:function(e){return(0,o.unifyRequestPromise)("channnelTask_querySignList",{data:e,method:"POST"})},doSign:function(e){return(0,o.unifyRequestPromise)("channnelTask_doSign",{data:e,method:"POST"})},autoSign:function(e){return(0,o.unifyRequestPromise)("channnelTask_autoSign",{data:e,method:"POST"})},signNotice:function(e){return(0,o.unifyRequestPromise)("channnelTask_signNotice",{data:e,method:"POST"})},getSkinConfig:function(e){return(0,o.unifyRequestPromise)("channelCenter_getSkinConfig",{url:"https://api.m.jd.com/client.action/channel/center/getSkinConfig",data:e})}};
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/api/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/common/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}function n(e){if(Array.isArray(e)){for(var n=0,t=Array(e.length);n<e.length;n++)t[n]=e[n];return t}return Array.from(e)}function t(e){return function(){var n=e.apply(this,arguments);return new Promise(function(e,t){function o(r,s){try{var a=n[r](s),i=a.value}catch(e){return void t(e)}if(!a.done)return Promise.resolve(i).then(function(e){o("next",e)},function(e){o("throw",e)});e(i)}return o("next")})}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.openChannelsActivity=exports.reserveVideo=exports.dealBookData=exports.getLiveInfoById=exports.openLive=exports.dealLivingData=void 0;var o=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},r=e(require("@base/storage")),s=require("./utils"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../api/index")),i=e(require("../../../common/toast/toast")),c=require("./constants"),l=require("../../../common/utils"),u=require("./runtime"),f=function(e,n){return new Promise(function(){var r=t(u.mark(function t(r){var a;return u.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:if(a={},1!=e.disable){t.next=5;break}return t.next=4,(0,s.promiseGenerator)(wx.getChannelsLiveNoticeInfo,{finderUserName:e.channelId});case 4:a=t.sent;case 5:console.log("主预约源数据---",e),console.log("主预约源wx返回信息---",a),1!=e.disable||0===a.customCode&&a.reservable?((a=o({},e,a)).channelId=e.channelId,a.startTimeStr=e.startTime?(0,s.formateBookDate)(Number(e.startTime)):"",a.reserveFlag=!!n,console.log("主预约数据处理后---",a),r(a)):r(null);case 8:case"end":return t.stop()}},t,this)}));return function(e){return r.apply(this,arguments)}}())},d=function(){var e=t(u.mark(function e(n,t){var o,s,a,l;return u.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(n){e.next=2;break}return e.abrupt("return",!1);case 2:return o=n.channelId,s=n.noticeId,a=s,l={},e.prev=5,e.next=8,r.getItem(c.RESERVE_FLAG_OBJ);case 8:l=e.sent,e.next=14;break;case 11:e.prev=11,e.t0=e.catch(5),console.log("获取本地存储数据出错",e.t0);case 14:wx.reserveChannelsLive({noticeId:a,success:function(e){console.log("reserveChannelsLive---",e),e&&6==e.state?(l[o]=a,t&&t(1)):e&&8==e.state?(l[o]=a,t&&t(1)):e&&["5","7","9"].indexOf(""+e.state)>=0?(t&&t(2),l[o]=""):(t&&t(2),l[o]="",i.show({icon:"none",content:"抱歉，该直播已无法预约"})),console.log("reserveObj---",l),r.setItem(c.RESERVE_FLAG_OBJ,l)},fail:function(e){t&&t(2),console.log("预约失败",e),l[o]="",r.setItem(c.RESERVE_FLAG_OBJ,l),e&&0==e.state?i.show({icon:"none",content:"网络好像出了点问题~重新连接一下吧"}):i.show({icon:"none",content:"预约太火爆了，请重新点击预约~"})}});case 15:case"end":return e.stop()}},e,this,[[5,11]])}));return function(n,t){return e.apply(this,arguments)}}();exports.dealLivingData=function(e,r){return new Promise(function(){var i=t(u.mark(function i(c,l){var f,d,v,h,p,m,I,g,x,L;return u.wrap(function(i){for(;;)switch(i.prev=i.next){case 0:if(f=[],d=[],v=e.liveList||[],v=e.majorLive?[e.majorLive].concat(n(v)):v,h=null,p=null,m=!1,I=h,!h||1!=h.disable){i.next=14;break}return i.next=11,(0,s.promiseGenerator)(wx.getChannelsLiveInfo,{finderUserName:h.channelId});case 11:p=i.sent,m=!0,I=p&&2===p.status?o({},p,{channelId:h.channelId,liveSkus:h.liveSkus,nonceId:h.nonceId}):null;case 14:for(console.log("newMajorLive----主推直播",I),g=0;g<v.length;g++)1==(x=v[g]).disable&&f.push(x),d.push((0,s.promiseGenerator)(wx.getChannelsLiveInfo,{finderUserName:x.channelId}));m||0!=f.length?Promise.all(d).then(function(){var e=t(u.mark(function e(t){var o,s,i,l,f,d,h;return u.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("wx返回的直播数据----",t),o=v.map(function(e,n){return{channelId:e.channelId,description:t[n].description||"",nickname:t[n].nickname||"",status:t[n].status||"",nonceId:t[n].nonceId,feedId:t[n].feedId,headUrl:t[n].headUrl||""}}),console.log("保存直播数据---",o,I),e.next=5,a.default.saveLiveInfos({liveInfos:I?[].concat(n(o),[I]):o,source:r});case 5:0===(s=e.sent).code&&s.data?(i=s.data,l=i.liveList,f=void 0===l?[]:l,d=i.majorLive,h=f&&f.filter(function(e){return 2===e.status}),console.log("保存直播数据返回---",s,h),c({liveList:h,majorLive:d&&2===d.status?d:null})):c({});case 7:case"end":return e.stop()}},e,this)}));return function(n){return e.apply(this,arguments)}}()):(L=v.filter(function(e){return 2===e.status}),console.log(L,h),c({liveList:L,majorLive:I&&2===I.status?I:null}));case 17:case"end":return i.stop()}},i,this)}));return function(e,n){return i.apply(this,arguments)}}())},exports.openLive=function(e,n){if(!e)return!1;var t=e.channelId,o=e.feedId,r=e.nonceId;wx.openChannelsLive({finderUserName:t,feedId:o,nonceId:r,success:function(e){n&&n(1),console.log("openChannelsLive成功",e)},fail:function(e){console.log("openChannelsLive-fail",e),n&&n(2),"openChannelsLive:fail cancel"!==e.errMsg&&i.show({icon:"none",content:"直播太火爆了，请重新点击进入直播间~"})}})},exports.getLiveInfoById=function(e){var n={videoId:e,feedId:"",nonceId:"",videoName:"",isLiveClose:!0};return new Promise(function(t,o){try{wx.getChannelsLiveInfo&&e?wx.getChannelsLiveInfo({finderUserName:e,success:function(n){var o=n||{},r=o.feedId,s=void 0===r?"":r,a=o.nonceId,i=void 0===a?"":a,c=o.nickname,l=void 0===c?"":c,u=o.status,f={feedId:s,nonceId:i,videoId:e,videoName:l,isLiveClose:3==(void 0===u?3:u)};console.log("成功获取直播数据：",n),t(f)},fail:function(e){console.warn("获取直播数据失败",e),t(n)}}):t(n)}catch(e){t(n)}})},exports.dealBookData=function(e,n){return new Promise(function(){var i=t(u.mark(function i(l,d){var v,h,p,m,I,g,x,L;return u.wrap(function(i){for(;;)switch(i.prev=i.next){case 0:return v={},i.prev=1,i.next=4,r.getItem(c.RESERVE_FLAG_OBJ);case 4:v=i.sent,console.log("缓存中预约标识----",v),i.next=11;break;case 8:i.prev=8,i.t0=i.catch(1),console.log("获取本地存储数据出错",i.t0);case 11:if(h=[],p=[],m=e.bookList||[],I=e.majorBook||{},console.log("---原始预约数据---",m,I),g=null,"{}"===JSON.stringify(I)){i.next=21;break}return i.next=20,f(I,""+v[I.channelId]==""+I.noticeId);case 20:g=i.sent;case 21:for(x=0;x<m.length;x++)1==(L=m[x]||{}).disable&&h.push(L),L.startTimeStr=L.startTime?(0,s.formateBookDate)(Number(L.startTime)):"",L.reserveFlag=""+v[L.channelId]==""+L.noticeId,p.push((0,s.promiseGenerator)(wx.getChannelsLiveNoticeInfo,{finderUserName:L.channelId}));1==I.disable||0!=h.length?Promise.all(p).then(function(){var e=t(u.mark(function e(t){var r,i,c,f,d,h,p,x,L;return u.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("预约数据微信返回res",t),r=[],m.forEach(function(e,n){0===t[n].customCode&&t[n].reservable?r.push({channelId:e.channelId,sequence:e.sequence,headUrl:e.headUrl||"",description:e.description||"",nickname:t[n].nickname||"",reservable:t[n].reservable||"",startTime:t[n].startTime||"",noticeId:t[n].noticeId||"",startTimeStr:t[n].startTime?(0,s.formateBookDate)(Number(t[n].startTime)):"",reserveFlag:""+v[e.channelId]==""+t[n].noticeId}):r.push({channelId:e.channelId})}),i=g?[].concat(r,[g]):[].concat(r,[{channelId:I.channelId}]),console.log("保存预约数据---",i),0==i.length){e.next=16;break}return e.next=8,a.default.saveBookInfos({bookInfos:i,source:n});case 8:c=e.sent,console.log("--保存预约数据f返回bookInfoRes---",c),f=[],d=null,c&&c.data&&(h=c.data,p=h.bookList,x=void 0===p?[]:p,L=h.majorBook,f=x,d=L?o({},L,{reserveFlag:""+v[L.channelId]==""+L.noticeId}):null,f=f.map(function(e,n){return o({},e,{reserveFlag:""+v[e.channelId]==""+e.noticeId})})),l({majorBook:d||null,bookList:f||[]}),e.next=17;break;case 16:l({majorBook:null,bookList:[]});case 17:case"end":return e.stop()}},e,this)}));return function(n){return e.apply(this,arguments)}}()):(console.log("预告数据----",e),l({majorBook:g,bookList:m}));case 23:case"end":return i.stop()}},i,this,[[1,8]])}));return function(e,n){return i.apply(this,arguments)}}())},exports.reserveVideo=d,exports.openChannelsActivity=function(e,n){var t=getApp().systemInfo.SDKVersion,o=(0,l.compareVersion)(t,"2.19.2")>=0;if(!e)return!1;if(!o)return i.show({icon:"none",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试"}),!1;var r=e.channelId,s=e.feedId;wx.openChannelsActivity({finderUserName:r,feedId:s,success:function(e){n&&n(1,e),console.log("openChannelsActivity成功",e)},fail:function(e){console.log("openChannelsActivity-fail",e),n&&n(2,e)}})};
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/common/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/common/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.URL_HOME="/pages/index/index",exports.ERRORS={SERVER_ERROR:9,NETWORK_ERROR:6001,LOGIN_ERROR:6002},exports.IMAGES={IMG_FLOATING_CLOSE:"https://img10.360buyimg.com/imagetools/jfs/t1/180157/23/403/709/60811733E57fe95f0/4977c139bbf05e32.png"},exports.RESERVE_FLAG_OBJ="reserve_flag_obj",exports.GROUP_DEFAULT_ICON="https://m.360buyimg.com/babel/jfs/t1/190180/10/4041/15297/60a62a85E25fbac0c/825cf384f061c23e.png",exports.GUEST_IMG={IMG_HAPPY_JOY:"https://img13.360buyimg.com/imagetools/jfs/t1/137240/2/23801/7292/614b0146E594e9a37/de46676da4b5933a.png",IMG_HAN_JOY:"https://img14.360buyimg.com/imagetools/jfs/t1/201685/23/10677/10332/6163f426E357daf2a/80f431f45b829ad0.png",IMG_UNHAPPY_JOY:"https://img10.360buyimg.com/imagetools/jfs/t1/201236/11/8774/10399/61516fefEa5680e3b/75f91a5683f4ce0e.png",IMG_SUCCESS_JOY:"https://img14.360buyimg.com/imagetools/jfs/t1/202590/32/10926/10389/6163f420E57b01b9d/b27fdd1c3116e8b5.png",IMG_BREAK_HEART:"https://img10.360buyimg.com/imagetools/jfs/t1/207238/22/2492/10139/61516f4fEd9603968/e20b582b638c0eb2.png"},exports.GUEST_TEXT={DIANDIAN:"快帮我点点~",BLACK_USER:"活动太火爆了，无法助力",ASSIST_MYSELF:"你不能为自己助力哦",ASSIST_AGAIN:"你已经帮助过TA了，再帮助其他好友吧~",NOT_NEED:"TA已经不需要助力了~"},exports.GUEST_BTN={LOGIN_TO_ASSIST:"去登录为TA助力",GO_LIVE:"去看直播",GO_CHANNEL:"去频道页逛逛",SHARE:"分享再领福利",WANT_WELFARE:"我也要领福利",TO_ASSIST:"为TA助力"},exports.FLOATING_ICON={FOLLOW:"https://img11.360buyimg.com/imagetools/jfs/t1/199339/13/10478/8832/615421cbEed3c2a7b/98bbfdf15e85b6a0.png",SHARE:"https://img13.360buyimg.com/imagetools/jfs/t1/205917/13/6876/8715/6167d821E9bc4b6cb/a295acafdc2d001c.png"};
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/common/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/common/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.show=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.page)this.page=e.page;else{var t=getCurrentPages();this.page=t[t.length-1]}this.page.setData(e)},exports.hide=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.page&&this.page.setData(e),delete this.page};
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/common/dialog.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/common/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.ZwReport=exports.RdReport=void 0;var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},a=function(){function t(t,e){for(var a=0;a<e.length;a++){var i=e[a];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(e,a,i){return a&&t(e.prototype,a),i&&t(e,i),e}}(),i=require("../../../api/Ptag/Ptag_utils"),r=require("../../../api/Ptag/Pv_utils"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../api/JDReport/JDReport")).default.init(),n={addPtag:function(t){console.log("rd埋点----",t),t&&i.PtagUtils.addPtag(t)},addPtagExposure:function(t){console.log("rd埋点曝光----",t),t&&r.PvUtils.addPtagExposure(t)},addPv:function(){for(var t=arguments.length,e=Array(t),a=0;a<t;a++)e[a]=arguments[a];console.log("rdpv曝光----",e),e&&r.PvUtils.addPv.apply(r.PvUtils,e)}},p=new(function(){function i(){t(this,i),this.activity_name="current",this.path="00"}return a(i,[{key:"setSource",value:function(t){this.activity_name=t.activity_name,this.path=t.path}},{key:"pv",value:function(t){var a={pageId:"W_jdgwxcx_video",pparam:e({},t.pparam,{activity_name:this.activity_name,path:this.path})};console.log("子午线pv埋点----",a,a.pparam),o.pv(a)}},{key:"exposure",value:function(t){var a={pageId:"W_jdgwxcx_video",eid:t.eid,eparam:e({},t.eparam,{activity_name:this.activity_name,path:this.path})};console.log("子午线exposure埋点----",a),o.exposure(a)}},{key:"click",value:function(t){var a={pageId:"W_jdgwxcx_video",eid:t.eid,eparam:e({},t.eparam,{activity_name:this.activity_name,path:this.path})};console.log("子午线点击埋点----",a),o.click(a)}}]),i}());exports.RdReport=n,exports.ZwReport=p;
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/common/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/common/object.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){return Object.prototype.toString.call(e)==="[object "+t+"]"}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isObjectNotNull=function(e){return!(!e||!Object.keys(e).length)},exports.isArrayNotNull=function(e){return!(!e||!e.length)},exports.convertToString=function(e){var t="";try{t=JSON.stringify(e).replace(/,/g,";")}catch(e){}return t},exports.isType=e,exports.getCodeAndMessage=function(t){return e(t,"Number")||e(t,"String")&&/^\d+$/g.test(t)?{code:t,message:t}:e(t,"Object")?{code:t.code||t.retCode||t.ret||t.errcode||-100,message:t.message||t.retMsg||t.errmsg||"未知错误"}:e(t,"Error")?(console.error("【视频号拉粉工具】BadJS",t),{code:-101,message:t.message}):{code:-100,message:"未知message"}};
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/common/object.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/common/runtime.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};!function(r){function e(t,r,e,n){var i=r&&r.prototype instanceof o?r:o,a=Object.create(i.prototype),c=new p(n||[]);return a._invoke=f(t,e,c),a}function n(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}function o(){}function i(){}function a(){}function c(t){["next","throw","return"].forEach(function(r){t[r]=function(t){return this._invoke(r,t)}})}function u(r){function e(o,i,a,c){var u=n(r[o],r,i);if("throw"!==u.type){var f=u.arg,h=f.value;return h&&"object"===(void 0===h?"undefined":t(h))&&g.call(h,"__await")?Promise.resolve(h.__await).then(function(t){e("next",t,a,c)},function(t){e("throw",t,a,c)}):Promise.resolve(h).then(function(t){f.value=t,a(f)},function(t){return e("throw",t,a,c)})}c(u.arg)}var o;this._invoke=function(t,r){function n(){return new Promise(function(n,o){e(t,r,n,o)})}return o=o?o.then(n,n):n()}}function f(t,r,e){var o=E;return function(i,a){if(o===j)throw new Error("Generator is already running");if(o===O){if("throw"===i)throw a;return d()}for(e.method=i,e.arg=a;;){var c=e.delegate;if(c){var u=h(c,e);if(u){if(u===S)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if(o===E)throw o=O,e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);o=j;var f=n(t,r,e);if("normal"===f.type){if(o=e.done?O:_,f.arg===S)continue;return{value:f.arg,done:e.done}}"throw"===f.type&&(o=O,e.method="throw",e.arg=f.arg)}}}function h(t,r){var e=t.iterator[r.method];if(e===v){if(r.delegate=null,"throw"===r.method){if(t.iterator.return&&(r.method="return",r.arg=v,h(t,r),"throw"===r.method))return S;r.method="throw",r.arg=new TypeError("The iterator does not provide a 'throw' method")}return S}var o=n(e,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,S;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=v),r.delegate=null,S):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,S)}function l(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function s(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function p(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(l,this),this.reset(!0)}function y(t){if(t){var r=t[L];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(g.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=v,r.done=!0,r};return n.next=n}}return{next:d}}function d(){return{value:v,done:!0}}var v,m=Object.prototype,g=m.hasOwnProperty,w="function"==typeof Symbol?Symbol:{},L=w.iterator||"@@iterator",x=w.asyncIterator||"@@asyncIterator",b=w.toStringTag||"@@toStringTag";r.wrap=e;var E="suspendedStart",_="suspendedYield",j="executing",O="completed",S={},k={};k[L]=function(){return this};var G=Object.getPrototypeOf,N=G&&G(G(y([])));N&&N!==m&&g.call(N,L)&&(k=N);var P=a.prototype=o.prototype=Object.create(k);i.prototype=P.constructor=a,a.constructor=i,a[b]=i.displayName="GeneratorFunction",r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===i||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,a):(t.__proto__=a,b in t||(t[b]="GeneratorFunction")),t.prototype=Object.create(P),t},r.awrap=function(t){return{__await:t}},c(u.prototype),u.prototype[x]=function(){return this},r.AsyncIterator=u,r.async=function(t,n,o,i){var a=new u(e(t,n,o,i));return r.isGeneratorFunction(n)?a:a.next().then(function(t){return t.done?t.value:a.next()})},c(P),P[b]="Generator",P[L]=function(){return this},P.toString=function(){return"[object Generator]"},r.keys=function(t){var r=[];for(var e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},r.values=y,p.prototype={constructor:p,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=v,this.done=!1,this.delegate=null,this.method="next",this.arg=v,this.tryEntries.forEach(s),!t)for(var r in this)"t"===r.charAt(0)&&g.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=v)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){function r(r,n){return i.type="throw",i.arg=t,e.next=r,n&&(e.method="next",e.arg=v),!!n}if(this.done)throw t;for(var e=this,n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n],i=o.completion;if("root"===o.tryLoc)return r("end");if(o.tryLoc<=this.prev){var a=g.call(o,"catchLoc"),c=g.call(o,"finallyLoc");if(a&&c){if(this.prev<o.catchLoc)return r(o.catchLoc,!0);if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else if(a){if(this.prev<o.catchLoc)return r(o.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<o.finallyLoc)return r(o.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&g.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var o=n;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=r&&r<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=t,i.arg=r,o?(this.method="next",this.next=o.finallyLoc,S):this.complete(i)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),S},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),s(e),S}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;s(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:y(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=v),S}}}("object"===("undefined"==typeof module?"undefined":t(module))?module.exports:{});
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/common/runtime.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return null==e?"":String(e)}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e};exports.toString=e,exports.navigateTo=function(t){return t=e(t).trim(),n.test(t)?r.goto(t):r.goto("/pages/h5/index",{url:t})},exports.promiseGenerator=function(e,r){return new Promise(function(o,n){e(t({},r,{success:function(e){o(t({customCode:0},e))},fail:function(e){o(t({customCode:1},e))}}))})},exports.formateBookDate=function(e){var t=1e3*e,r=new Date(t),o=r.getMonth()+1,n=r.getDate();o=o<10?"0"+o:o,n=n<10?"0"+n:n;var a=r.getHours()<10?"0"+r.getHours():r.getHours(),i=r.getMinutes()<10?"0"+r.getMinutes():r.getMinutes(),u=new Date,g=u.getFullYear(),s=u.getMonth()+1,c=u.getDate(),m=new Date(g+"/"+s+"/"+c+" 23:59:59").getTime(),f=new Date(g+"/"+s+"/"+c+" 00:00:00").getTime(),l=new Date(m+864e5).getTime(),p=new Date(m+1728e5).getTime();return f<t&&t<m?"今天 "+a+":"+i+" 开播":t<l?"明天 "+a+":"+i+" 开播":t<p?"后天 "+a+":"+i+" 开播":o+"."+n+" "+a+":"+i+" 开播 "},exports.loadImage=function(e,t){return new Promise(function(r,n){t.imgLoader||(t.imgLoader=new o.ImgLoader(t)),t.imgLoader.load(e,function(e,t){e?n(e):r(t)})})};var r=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../common/navigator")),o=require("../../../common/img_loader/img_loader"),n=/^\/?pages\//i;
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/video_channel/interact-task/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.show=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.page)this.page=e.page;else{var p=getCurrentPages();this.page=p[p.length-1]}this.page.setData({popupExchangeSuccessShow:!!e.exchangeSuccessShow,popupExchangeFailShow:!!e.exchangeFailShow,popupFailInfo:e.failInfo,popupRedPacketInfo:e.redPacketInfo})},exports.hide=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.page&&this.page.setData({popupExchangeSuccessShow:e.exchangeSuccessShow,popupExchangeFailShow:e.exchangeFailShow,popupFailInfo:{},popupRedPacketInfo:{}}),delete this.page};
},{isPage:false,isComponent:false,currentFile:'pages/video_channel/interact-task/popup.js'});$gwx11_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_0 || [];
function gz$gwx11_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'logo']])
Z([3,'onClick'])
Z([3,'floating posf'])
Z([[7],[3,'hidden']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'noClose']]],[[7],[3,'IMG_FLOATING_CLOSE']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_0=true;
var x=['./pages/video_channel/components/floating/floating.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catch:tap',1,'class',1,'hidden',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/components/floating/floating.wxml'] = [$gwx11_XC_0, './pages/video_channel/components/floating/floating.wxml'];else __wxAppCode__['pages/video_channel/components/floating/floating.wxml'] = $gwx11_XC_0( './pages/video_channel/components/floating/floating.wxml' );
	;__wxRoute = "pages/video_channel/components/floating/floating";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/components/floating/floating.js";define("pages/video_channel/components/floating/floating.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../common/constants"),e=require("../../../../common/utils"),n=require("../../../../common/navigator.js");Component({properties:{noClose:{type:Boolean,value:!1},logo:{type:String,value:"",observer:function(t){this.setData({hidden:!t})}},url:{type:String,value:""}},externalClasses:["posf"],data:{hidden:!1,IMG_FLOATING_CLOSE:t.IMAGES.IMG_FLOATING_CLOSE},lifetimes:{attached:function(){},created:function(){this.triggerEventFun=(0,e.debounce)(this.triggerEventFun,200)}},methods:{triggerEventFun:function(t,e,n){this.triggerEvent(t,e,n)},onClose:(0,e.throttle)(function(){this.setData({hidden:!0}),this.triggerEventFun("close",{type:"bubblePush"})}),onClick:(0,e.throttle)(function(t){var e=this.data.url,i=void 0===e?"":e;i&&(0,n.goto)(i),this.triggerEventFun("click",{type:"bubblePush"})})}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/components/floating/floating.js'});require("pages/video_channel/components/floating/floating.js");$gwx11_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_1 || [];
function gz$gwx11_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'contentStyle']])
Z([[2,'!'],[1,0]])
Z([[7],[3,'show']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_1=true;
var x=['./pages/video_channel/components/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_1_1()
var cF=_mz(z,'popup',['contentStyle',0,'noClose',1,'show',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
_(r,cF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/components/loading/loading.wxml'] = [$gwx11_XC_1, './pages/video_channel/components/loading/loading.wxml'];else __wxAppCode__['pages/video_channel/components/loading/loading.wxml'] = $gwx11_XC_1( './pages/video_channel/components/loading/loading.wxml' );
	;__wxRoute = "pages/video_channel/components/loading/loading";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/components/loading/loading.js";define("pages/video_channel/components/loading/loading.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{show:{type:Boolean,value:!1},contentStyle:{type:String,value:""}},behaviors:[],data:{},observers:{},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/components/loading/loading.js'});require("pages/video_channel/components/loading/loading.js");$gwx11_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_2 || [];
function gz$gwx11_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup_wrap'])
Z([[7],[3,'customStyle']])
Z([[2,'&&'],[[7],[3,'currentShow']],[[7],[3,'mask']]])
Z([[7],[3,'currentInited']])
Z([a,[3,'popup_content '],[[2,'+'],[[2,'+'],[[7],[3,'transition']],[1,' ']],[[7],[3,'type']]]])
Z([[7],[3,'contentStyle']])
Z([[2,'!'],[[7],[3,'noClose']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_2=true;
var x=['./pages/video_channel/components/popup/popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_2_1()
var cI=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,2,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,3,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var eN=_n('slot')
_(aL,eN)
var tM=_v()
_(aL,tM)
if(_oz(z,6,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(lK,aL)
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(r,cI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/components/popup/popup.wxml'] = [$gwx11_XC_2, './pages/video_channel/components/popup/popup.wxml'];else __wxAppCode__['pages/video_channel/components/popup/popup.wxml'] = $gwx11_XC_2( './pages/video_channel/components/popup/popup.wxml' );
	;__wxRoute = "pages/video_channel/components/popup/popup";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/components/popup/popup.js";define("pages/video_channel/components/popup/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../common/wqvue/indexv1.2").WqComponent)({props:{show:{type:Boolean,default:!1},mask:{type:Boolean,default:!0},noClose:{type:Boolean,default:!1},isCustomCloseHandle:{type:Boolean,default:!1},positionType:{type:String,default:"center"},type:{type:String,default:""},title:{type:String,default:""},customStyle:{type:String,default:""},contentStyle:{type:String,default:""}},data:{currentInited:!1,currentShow:!1,currentHide:!1,now:Date.now()},computed:{transition:function(){var t=this.positionType;return this.currentShow&&(t+=" show"),this.currentHide&&(t+=" hide"),t},contentPosType:function(){return"bottom"===this.positionType?"bottom":""}},watch:{show:{handler:function(t){t?this.showPopup():this.hidePopup()},immediate:!1}},methods:{banScroll:function(){},showPopup:function(){var t=this;this._isShow=!0,this.currentInited=!0,this.$nextTick(function(){t._isShow&&(t.currentShow=!0,t.currentHide=!1)})},hidePopup:function(){var t=this;this._isShow=!1,this.currentHide=!0,this.currentShow=!1,this.$nextTick(function(){t.$setTimeout(function(){t._isShow||(t.currentHide=!1,t.currentInited=!1)},100)})},onClose:function(t){this.$emit("close"),this.isCustomCloseHandle||this.hidePopup()},setBodyScroll:function(){},setBodyFixed:function(){}}},"popup");
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/components/popup/popup.js'});require("pages/video_channel/components/popup/popup.js");$gwx11_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_3 || [];
function gz$gwx11_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sign-dialog-container'])
Z([3,'reward-wrap'])
Z([[2,'&&'],[[7],[3,'signData']],[[6],[[7],[3,'signData']],[3,'zbbInfo']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'signData']],[[6],[[7],[3,'signData']],[3,'hbInfo']]],[[6],[[7],[3,'signData']],[3,'zbbInfo']]],[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'success']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'signData']],[[6],[[7],[3,'signData']],[3,'hbInfo']]],[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'success']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'signData']],[3,'hbInfo']],[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'success']]],[[2,'==='],[[6],[[7],[3,'signData']],[3,'signDays']],[[6],[[7],[3,'signData']],[3,'totalDays']]]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'signData']],[3,'hbInfo']]],[[2,'!=='],[[6],[[7],[3,'signData']],[3,'signDays']],[[6],[[7],[3,'signData']],[3,'totalDays']]]])
Z([[2,'&&'],[[6],[[7],[3,'signData']],[3,'hbInfo']],[[2,'!'],[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'success']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_3=true;
var x=['./pages/video_channel/components/sign-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_3_1()
var oP=_n('view')
_rz(z,oP,'class',0,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',1,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,2,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,3,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(cT,cW)
if(_oz(z,4,e,s,gg)){cW.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(oP,cT)
var xQ=_v()
_(oP,xQ)
if(_oz(z,5,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,6,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,7,e,s,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/components/sign-dialog/index.wxml'] = [$gwx11_XC_3, './pages/video_channel/components/sign-dialog/index.wxml'];else __wxAppCode__['pages/video_channel/components/sign-dialog/index.wxml'] = $gwx11_XC_3( './pages/video_channel/components/sign-dialog/index.wxml' );
	;__wxRoute = "pages/video_channel/components/sign-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/components/sign-dialog/index.js";define("pages/video_channel/components/sign-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}function t(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,n){function o(r,i){try{var c=t[r](i),s=c.value}catch(e){return void n(e)}if(!c.done)return Promise.resolve(s).then(function(e){o("next",e)},function(e){o("throw",e)});e(s)}return o("next")})}}var n=require("../../../../bases/component.js"),o=e(require("../../../../common/toast/toast")),r=e(require("../../../../common/modal/modal.js")),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../../api/index")),c=e(require("../../../../common/subscribe-guider/helper")),s=e(require("../../common/dialog")),a=require("../../common/log"),u=require("../../common/runtime"),p="DM6O3X7EHNT4amM26m3ZnEC0-3xz4K-vj8DesRB4egU";new n.JDComponent({properties:{signData:{type:Object},pageId:{type:String}},ready:function(){var e=this.properties,t=e.pageId,n=e.signData,o=void 0===n?{}:n;a.ZwReport.exposure({eid:"W_jdgwxcx_"+t+"_SignupPopExpo",pageId:"W_jdgwxcx_"+t,eparam:{day:o.signDays,poptype:o.hbInfo?1:0,status:o.hbInfo&&o.hbInfo.success?1:0}})},methods:{handleNextDayClick:function(e){var t=this,n=this.data,o=n.pageId,r=n.signData;wx.getSetting({withSubscriptions:!0,success:function(e){console.log("getSetting----",e);var n=e.subscriptionsSetting,i=(void 0===n?{}:n).itemSettings,c=void 0===i?{}:i;c&&"reject"===c[p]?(a.ZwReport.click({pageId:"W_jdgwxcx_"+o,eid:"W_jdgwxcx_"+o+"_SignupPop",eparam:{remind:1}}),t.showOpenSettingConfirm(o,r)):(a.ZwReport.click({pageId:"W_jdgwxcx_"+o,eid:"W_jdgwxcx_"+o+"_SignupPop",eparam:{remind:0}}),t.requestSubscribeMessage(o,r))}})},doPushOnOff:function(e,n){var r=this;return t(u.mark(function t(){var n;return u.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.turnOffTip({source:0});case 3:n=t.sent,console.log("接口返回",n),0==n.code?(o.show({icon:"none",content:"成功开启提醒,签到不容错过哦~"}),s.hide({dialog:{signDialogShow:!1,signData:{}}}),a.ZwReport.click({pageId:"W_jdgwxcx_"+e,eid:"W_jdgwxcx_"+e+"_ApprovePopAgree",eparam:{status:1}})):a.ZwReport.click({pageId:"W_jdgwxcx_"+e,eid:"W_jdgwxcx_"+e+"_ApprovePopAgree",eparam:{status:0}}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.log("调用开启方法报错",t.t0);case 11:case"end":return t.stop()}},t,r,[[0,8]])}))()},showOpenSettingConfirm:function(e){r.show({title:"啊哦，订阅失败",content:"去设置中打开消息提醒，不错过签到奖励~",confirmText:"去设置",showCancel:!0,cancelText:"取消",confirmColor:"#e93b3d",success:function(){a.ZwReport.click({pageId:"W_jdgwxcx_"+e,eid:"W_jdgwxcx_"+e+"_CancelPopSetup"}),wx.openSetting({success:function(e){console.error("opensetting:",e)}})},fail:function(){a.ZwReport.click({pageId:"W_jdgwxcx_"+e,eid:"W_jdgwxcx_"+e+"_CancelPopCancel"})}})},requestSubscribeMessage:function(e,t){var n=this;wx.canIUse("requestSubscribeMessage")?(c.delayShow({tplCount:1,delay:800}),wx.requestSubscribeMessage({tmplIds:[p],success:function(o){c.hide(),console.log("--requestSubscribeMessage--",o),"requestSubscribeMessage:ok"==o.errMsg&&("accept"===o[p]?n.doPushOnOff(e,t):a.ZwReport.click({pageId:"W_jdgwxcx_"+e,eid:"W_jdgwxcx_"+e+"_ApprovePopCancel"}))},fail:function(e){console.error("catch fail res: ",e),c.hide(),20004==e.errCode?n.showOpenSettingConfirm():o.show({content:"网络异常，请稍后重试~",duration:3e3})}})):o.show({content:"当前版本过低暂无法使用该功能，请升级至微信最新版本",duration:3e3})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/components/sign-dialog/index.js'});require("pages/video_channel/components/sign-dialog/index.js");$gwx11_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_4 || [];
function gz$gwx11_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_4=true;
var x=['./pages/video_channel/index/components/add-address/add-address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/add-address/add-address.wxml'] = [$gwx11_XC_4, './pages/video_channel/index/components/add-address/add-address.wxml'];else __wxAppCode__['pages/video_channel/index/components/add-address/add-address.wxml'] = $gwx11_XC_4( './pages/video_channel/index/components/add-address/add-address.wxml' );
	;__wxRoute = "pages/video_channel/index/components/add-address/add-address";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/add-address/add-address.js";define("pages/video_channel/index/components/add-address/add-address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../api/index.js")),n=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../../../../common/toast/toast")),i=require("../../../../../bases/component.js"),o=require("../../../../../common/utils"),r=require("../../../common/log");new i.JDComponent({properties:{activityId:{type:String,value:""},videoId:{type:String,value:""},encryptValue:{type:String,value:""},addressInfo:{type:Object,value:{}},addressFlag:{type:String,value:0,observer:function(t){this.setData({elementDisabled:1==t})}}},data:{elementDisabled:!1},created:function(){this.formSubmit=(0,o.throttle)(this.formSubmit,2e3),this.triggerEventFun=(0,o.debounce)(this.triggerEventFun,200)},methods:{triggerEventFun:function(t,e,n){this.triggerEvent(t,e,n)},showToast:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];n.show({page:this.page,icon:e?n.ICON.SUCCESS:n.ICON.WARNING,content:t})},dispatchEvent:function(t,e){this.triggerEventFun("addstatus",{status:t,addressInfo:e,type:"bubblePush"})},postAddressInfo:function(t){var n=this;e.default.addAddress(t,!0).then(function(e){"number"==typeof e?(n.showToast("提交成功",!0),n.setData({elementDisabled:!0}),n.dispatchEvent(1,t)):(n.dispatchEvent(2,t),n.showToast(e))})},formSubmit:function(e){var n=this,i=this.data,o=i.videoId,a=void 0===o?"":o,s=i.activityId,d=void 0===s?"":s,u=i.encryptValue,c=void 0===u?"":u,l=i.elementDisabled,v=void 0!==l&&l,f=t({},e.detail.value,{activityId:d,encryptRewardValue:c});v||(Object.values(e.detail.value).some(function(t){return 0===t.length})?this.showToast("请填写全部信息后再提交"):(r.ZwReport.click({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_Submit",eparam:{contentid:a||"-100",activityid:d||"-100"}}),wx.showModal({title:"是否确认提交？",content:"提交地址后不可修改，请仔细填写地址",success:function(t){t.confirm&&n.postAddressInfo(f,!0)}})))}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/add-address/add-address.js'});require("pages/video_channel/index/components/add-address/add-address.js");$gwx11_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_5 || [];
function gz$gwx11_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'disable']],[1,0]],[[2,'!'],[[7],[3,'isCommon']]]],[[2,'!'],[[7],[3,'isSingle']]]])
Z([3,'handleClick'])
Z([3,'book-container'])
Z([[7],[3,'bookInfo']])
Z([3,'video-footer'])
Z([[6],[[7],[3,'bookInfo']],[3,'startTimeStr']])
Z([3,'book-btn'])
Z([[6],[[7],[3,'bookInfo']],[3,'reserveFlag']])
Z([[2,'!'],[[6],[[7],[3,'bookInfo']],[3,'reserveFlag']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'disable']],[1,0]],[[7],[3,'isCommon']]],[[2,'!'],[[7],[3,'isSingle']]]])
Z(z[1])
Z(z[4])
Z(z[3])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'disable']],[1,0]],[[7],[3,'isSingle']]])
Z(z[1])
Z(z[6])
Z(z[3])
Z(z[7])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_5=true;
var x=['./pages/video_channel/index/components/book-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_5_1()
var aZ=_v()
_(r,aZ)
if(_oz(z,0,e,s,gg)){aZ.wxVkey=1
var b3=_mz(z,'view',['catchtap',1,'class',1,'data-bookinfo',2],[],e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',4,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,5,e,s,gg)){x5.wxVkey=1
}
var o6=_n('view')
_rz(z,o6,'class',6,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,7,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(o6,c8)
if(_oz(z,8,e,s,gg)){c8.wxVkey=1
}
f7.wxXCkey=1
c8.wxXCkey=1
_(o4,o6)
x5.wxXCkey=1
_(b3,o4)
_(aZ,b3)
}
var t1=_v()
_(r,t1)
if(_oz(z,9,e,s,gg)){t1.wxVkey=1
var h9=_mz(z,'view',['catchtap',10,'class',1,'data-bookinfo',2],[],e,s,gg)
var o0=_n('view')
_rz(z,o0,'class',13,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,14,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,15,e,s,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(h9,o0)
_(t1,h9)
}
var e2=_v()
_(r,e2)
if(_oz(z,16,e,s,gg)){e2.wxVkey=1
var lCB=_mz(z,'view',['catchtap',17,'class',1,'data-bookinfo',2],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,20,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,21,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(e2,lCB)
}
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/book-video/index.wxml'] = [$gwx11_XC_5, './pages/video_channel/index/components/book-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/book-video/index.wxml'] = $gwx11_XC_5( './pages/video_channel/index/components/book-video/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/book-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/book-video/index.js";define("pages/video_channel/index/components/book-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=require("../../../common/log"),n=require("../../../common/common"),t={created:function(){},ready:function(){var e=this.properties.bookInfo;o.ZwReport.exposure({eid:"W_jdgwxcx_video_BookCardExpo",page_no:"3600",eparam:{contentid:e.channelId,button:e.reserveFlag?1:2}})},detached:function(){},computed:{},properties:{bookInfo:{type:Object,value:{}},isCommon:{type:Boolean},isSingle:{type:Boolean}},methods:{handleClick:function(e){var t=this,r=e.currentTarget.dataset.bookinfo;console.log("this.data.bookInfo",r),r.reserveFlag||(0,n.reserveVideo)(r,function(e){1==e&&t.triggerEvent("refreshbook"),o.ZwReport.click({eid:"W_jdgwxcx_video_BookCard",eparam:{contentid:r.channelId,status:e}})})}}};new e.JDComponent(t);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/book-video/index.js'});require("pages/video_channel/index/components/book-video/index.js");$gwx11_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_6 || [];
function gz$gwx11_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isDefault']]],[[7],[3,'canShowChanelLive']]],[[7],[3,'configInfo']]],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]]])
Z([3,'dialog-container'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'configInfo']],[3,'topUrl']],[3,');']])
Z([[7],[3,'isDefault']])
Z([3,'dialog-content'])
Z([a,z[2][1],[[2,'?:'],[[7],[3,'isDefault']],[[6],[[7],[3,'configInfo']],[3,'groupQrcode']],[[6],[[7],[3,'configInfo']],[3,'bookImg']]],z[2][3]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'configInfo']],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]]])
Z([[2,'!'],[[7],[3,'canShowChanelLive']]])
Z([[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'description']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'configInfo']],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]],[[2,'!=='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'reservable']],[1,true]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'configInfo']],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]],[[2,'!=='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'reservable']],[1,true]]],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'startTime']]])
Z([[2,'&&'],[[7],[3,'configInfo']],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]])
Z([3,'dialog-actions'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]],[[2,'!'],[[7],[3,'canShowChanelLive']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'reservable']],[1,true]]],[[2,'!'],[[7],[3,'hasReserve']]]])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]],[[7],[3,'hasReserve']]])
Z([3,'dialog-footer'])
Z([[2,'==='],[[6],[[7],[3,'configInfo']],[3,'showFlag']],[1,'0']])
Z([[2,'!'],[[7],[3,'isDefault']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_6=true;
var x=['./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_6_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
else{bGB.wxVkey=2
var oHB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,3,e,s,gg)){xIB.wxVkey=1
}
else{xIB.wxVkey=2
var fKB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,6,e,s,gg)){cLB.wxVkey=1
var cOB=_v()
_(cLB,cOB)
if(_oz(z,7,e,s,gg)){cOB.wxVkey=1
var oPB=_v()
_(cOB,oPB)
if(_oz(z,8,e,s,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
}
else{cOB.wxVkey=2
}
cOB.wxXCkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,9,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,10,e,s,gg)){oNB.wxVkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
_(xIB,fKB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,11,e,s,gg)){oJB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',12,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,13,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,14,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(lQB,eTB)
if(_oz(z,15,e,s,gg)){eTB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
_(oJB,lQB)
}
oJB.wxXCkey=1
}
var bUB=_n('view')
_rz(z,bUB,'class',16,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,17,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,18,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
_(oHB,bUB)
xIB.wxXCkey=1
_(bGB,oHB)
}
bGB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml'] = [$gwx11_XC_6, './pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml'];else __wxAppCode__['pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml'] = $gwx11_XC_6( './pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml' );
	;__wxRoute = "pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.js";define("pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,n){function o(r,a){try{var i=t[r](a),s=i.value}catch(e){return void n(e)}if(!i.done)return Promise.resolve(s).then(function(e){o("next",e)},function(e){o("throw",e)});e(s)}return o("next")})}}var t=function(){function e(e,t){var n=[],o=!0,r=!1,a=void 0;try{for(var i,s=e[Symbol.iterator]();!(o=(i=s.next()).done)&&(n.push(i.value),!t||n.length!==t);o=!0);}catch(e){r=!0,a=e}finally{try{!o&&s.return&&s.return()}finally{if(r)throw a}}return n}return function(t,n){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e},o=require("../../../../../common/wqvue/indexv1.2"),r=require("../../../../../common/utils"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),i=require("../../../common/utils"),s=require("../../../common/log"),c=require("../../../common/common"),u=require("../../../common/constants"),f=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("@base/storage")),l=require("../../../common/runtime"),d=getApp().systemInfo.SDKVersion,v={data:{configInfo:{},hasReserve:!1},created:function(){},onShow:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("options---",e)},ready:function(){this.getPageData()},detached:function(){},computed:{sCanTxt:function(){return(0,r.compareVersion)(d,"2.19.0")>=0?"长按识别二维码，添加社群小助手加入":"截图扫一扫二维码，添加社群小助手加入"},canShowChanelLive:function(){return(0,r.compareVersion)(d,"2.29.0")>=0},isDefault:function(){return!this.configInfo.liveInfo||2!=this.configInfo.liveInfo.status&&!0!==this.configInfo.liveInfo.reservable}},methods:{getPageData:function(){this.$root.pageParams.alertAdverId&&this.getCacheConfigData()},getHasReserve:function(t){var n=this;return e(l.mark(function e(){var o;return l.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return t.noticeId||(n.hasReserve=!1),e.prev=1,e.next=4,f.getItem(u.RESERVE_FLAG_OBJ);case 4:o=e.sent,n.hasReserve=o[t.channelId]===t.noticeId,e.next=11;break;case 8:e.prev=8,e.t0=e.catch(1),n.hasReserve=!1;case 11:console.log("是否已预约",n.hasReserve);case 12:case"end":return e.stop()}},e,n,[[1,8]])}))()},pvLog:function(){var t=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e(l.mark(function e(){var r,a,i,c,u,d,v,g,p,h,m,I,R,y,b;return l.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.$root.pageParams.alertAdverId,a=o.reservable,i=o.status,c=o.startTime,u={"139375.5.1":{type:3,button:4},"139375.6.1":{type:1,button:3},"139375.7.1":{type:2,button:1},"139375.7.2":{type:2,button:2}},d=!0===a,v=!1===a,g=d||v?2:3,p=2==i?1:g,h=!1,e.prev=8,e.next=11,f.getItem("videoReserve-"+c);case 11:m=e.sent,h=m,e.next=18;break;case 15:e.prev=15,e.t0=e.catch(8),h=!1;case 18:I=h?"139375.7.1":"139375.7.2",R=1===p?"139375.6.1":I,y=2!=i&&!0!==a,b="",b=""+o=="{}"||y?"139375.5.1":R,s.RdReport.addPtagExposure(b),s.ZwReport.exposure({eid:"W_jdgwxcx_video_PopButtonExpo",page_no:"3600",eparam:n({agid:r},u[b])});case 25:case"end":return e.stop()}},e,t,[[8,15]])}))()},zWClickLog:function(e){console.log("进来了-----",e);var t=this.$root.pageParams.alertAdverId;s.ZwReport.click({eid:"W_jdgwxcx_video_PopButton",eparam:n({agid:t},e)})},handleChannelLickTap:function(e){var t={type:1,button:3,status:1};this.zWClickLog(n({},e.target.dataset,t))},getCacheConfigData:function(){var t=this;return e(l.mark(function e(){var o,i,s,c,u;return l.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return o=t.$root.pageParams.alertAdverId,e.prev=1,e.next=4,a.default.queryAlertConfig({alertAdverId:o});case 4:i=e.sent,console.log("时间-后端缓存东东农场res",(new Date).getTime()),s=i.data,c=void 0===s?{}:s,i&&0===i.code&&i.data?(u=c.groupName?c.groupName.split(" "):[],c.groupName1=u[0],c.groupName2=u[1],(0,r.compareVersion)(d,"2.15.0")<0?(delete c.liveInfo,t.pvLog(),t.configInfo=n({},c)):c.liveInfo?((0,r.compareVersion)(d,"2.19.0")<0&&delete c.liveInfo.reservable,t.pvLog(c.liveInfo),t.configInfo=n({},c),t.getHasReserve(c.liveInfo)):t.getVideoInfoByWx(c)):(t.triggerEvent("close"),i.message&&t.$root.showToast({icon:"none",content:i.message})),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(1),t.triggerEvent("close"),t.$root.showToast({icon:"none",content:e.t0.message}),console.log("e",e.t0);case 15:case"end":return e.stop()}},e,t,[[1,10]])}))()},getVideoInfoByWx:function(e){var o=this,s=e.channelId,c={},u=[(0,i.promiseGenerator)(wx.getChannelsLiveInfo,{finderUserName:s})];(0,r.compareVersion)(d,"2.19.0")>=0&&u.push((0,i.promiseGenerator)(wx.getChannelsLiveNoticeInfo,{finderUserName:s})),Promise.all(u).then(function(i){console.log("微信获取res----",i);var s=t(i,2),u=s[0],f=s[1],l=void 0===f?{}:f;0===u.customCode&&(c={channelId:e.channelId,feedId:u.feedId,nonceId:u.nonceId,description:e.description,status:u.status,headUrl:u.headUrl,nickname:u.nickname}),0===l.customCode&&""+l.reservable!="undefined"&&(c=n({},c,{channelId:e.channelId,noticeId:l.noticeId,headUrl:l.headUrl,nickname:l.nickname,reservable:l.reservable,startTime:l.startTime})),console.log("微信获取的东东农场liveInfo---",c),"{}"!=JSON.stringify(c)&&(0,r.compareVersion)(d,"2.19.0")>=0&&a.default.saveReservInfo(c),o.getHasReserve(l),o.configInfo=n({},e,{liveInfo:c}),o.pvLog(c),console.log("configInfo-----",o.configInfo)}).catch(function(e){this.pvLog(),console.log(e)})},handleClickButton:function(){var e=this;if(!this.configInfo||!this.configInfo.liveInfo)return s.RdReport.addPtag("139375.3.1"),!1;var t=this.configInfo.liveInfo;2==t.status?(0,c.openLive)(t,function(t){1==t?(s.RdReport.addPtag("139375.1.1"),e.zWClickLog({type:1,button:3,status:1})):(s.RdReport.addPtag("139375.1.2"),e.zWClickLog({type:1,button:3,status:2}))}):this.hasReserve?(console.log("hasReserve",this.$root,this.hasReserve),this.zWClickLog({type:2,button:1}),s.RdReport.addPtag("139375.2.3"),this.triggerEvent("close")):(0,c.reserveVideo)(t,function(t){1==t?(e.hasReserve=!0,e.zWClickLog({type:2,button:2,status:1}),s.RdReport.addPtag("139375.2.1")):(e.hasReserve=!1,e.zWClickLog({type:2,button:2,status:2}),s.RdReport.addPtag("139375.2.2")),e.$setTimeout(function(){e.triggerEvent("refreshpagedata")},100)})}}};new o.WqComponent(v);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.js'});require("pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.js");$gwx11_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_7 || [];
function gz$gwx11_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([3,'sku-container'])
Z([[7],[3,'skuInfo']])
Z([3,'sku-footer'])
Z([[2,'=='],[[6],[[7],[3,'skuInfo']],[3,'zy']],[1,1]])
Z([[6],[[7],[3,'skuInfo']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_7=true;
var x=['./pages/video_channel/index/components/feeds/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_7_1()
var fYB=_mz(z,'view',['bindtap',0,'class',1,'data-skuinfo',1],[],e,s,gg)
var cZB=_n('view')
_rz(z,cZB,'class',3,e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,4,e,s,gg)){h1B.wxVkey=1
}
var o2B=_v()
_(cZB,o2B)
if(_oz(z,5,e,s,gg)){o2B.wxVkey=1
}
h1B.wxXCkey=1
o2B.wxXCkey=1
_(fYB,cZB)
_(r,fYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/feeds/index.wxml'] = [$gwx11_XC_7, './pages/video_channel/index/components/feeds/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/feeds/index.wxml'] = $gwx11_XC_7( './pages/video_channel/index/components/feeds/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/feeds/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/feeds/index.js";define("pages/video_channel/index/components/feeds/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=require("../../../common/log"),t={created:function(){},ready:function(){var e=this.properties.skuInfo;o.ZwReport.exposure({eid:"W_jdgwxcx_video_skuCardExpo",page_no:"3600",eparam:{skuid:e.skuId}})},detached:function(){},computed:{},properties:{skuInfo:{type:Object,value:{}}},methods:{handleClick:function(e){console.log("this.data.skuinfo",this,this.$goto);var t=e.currentTarget.dataset.skuinfo;o.ZwReport.click({eid:"W_jdgwxcx_video_skuCard",eparam:{skuid:t.skuId}}),o.RdReport.addPtag("139375.10.1"),this.$gotoItem({sku:t.skuId})}}};new e.JDComponent(t);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/feeds/index.js'});require("pages/video_channel/index/components/feeds/index.js");$gwx11_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_8 || [];
function gz$gwx11_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'taskStatus']])
Z([a,[3,'img-size guide-box flex-column '],[[2,'?:'],[[2,'=='],[[7],[3,'taskStatus']],[1,2]],[1,'login'],[1,'not-login']]])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,4]],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productPic']]])
Z([[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'reward']])
Z([[2,'!='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_8=true;
var x=['./pages/video_channel/index/components/follow-guide/follow-guide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_8_1()
var o4B=_v()
_(r,o4B)
if(_oz(z,0,e,s,gg)){o4B.wxVkey=1
var l5B=_n('view')
_rz(z,l5B,'class',1,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,2,e,s,gg)){a6B.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){a6B.wxVkey=2
var t7B=_v()
_(a6B,t7B)
if(_oz(z,4,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
}
a6B.wxXCkey=1
_(o4B,l5B)
}
o4B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/follow-guide/follow-guide.wxml'] = [$gwx11_XC_8, './pages/video_channel/index/components/follow-guide/follow-guide.wxml'];else __wxAppCode__['pages/video_channel/index/components/follow-guide/follow-guide.wxml'] = $gwx11_XC_8( './pages/video_channel/index/components/follow-guide/follow-guide.wxml' );
	;__wxRoute = "pages/video_channel/index/components/follow-guide/follow-guide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/follow-guide/follow-guide.js";define("pages/video_channel/index/components/follow-guide/follow-guide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../common/navigator.js"),i=require("../../../../../bases/component.js"),t=function(e){if(e&&e.__esModule)return e;var i={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(i[t]=e[t]);return i.default=e,i}(require("../../../../../common/login/login")),o=require("../../../../../common/utils"),n=require("../../../common/log");new i.JDComponent({properties:{taskStatus:{type:Number,value:0,observer:function(e){1===e?this.exposureReport("W_jdgwxcx_videofans_signExpo"):2===e&&this.exposureReport("W_jdgwxcx_videofans_followExpo")}},activityData:{type:Object,value:{videoId:"",activityRuleUrl:"",rewardInfo:{reward:0,rewardType:0,productPic:"",productName:""}}},liveInfo:{type:Object,value:{feedId:"",nonceId:"",videoId:"",isLiveClose:!0}}},created:function(){this.startLogin=(0,o.throttle)(this.doLogin,2e3),this.triggerEventFun=(0,o.debounce)(this.triggerEventFun,200)},methods:{openLiveChannel:function(e){var i=this;this.clickReport("W_jdgwxcx_videofans_enterLive",e);try{var t=this.data.liveInfo||{},o=t.nonceId,n=void 0===o?"":o,r=t.feedId,a=void 0===r?"":r,c=t.videoId,s=void 0===c?"":c;wx.openChannelsLive?n&&a&&s?(wx.openChannelsLive({feedId:a,nonceId:n,finderUserName:s,success:function(e){i.clickReport("W_jdgwxcx_videofans_liveAllow",null,3)},fail:function(e){i.clickReport("W_jdgwxcx_videofans_liveCancel",null,3)}}),this.exposureReport("W_jdgwxcx_videofans_liveExpo",3)):this.showMsg("跳转失败，参数异常请稍后重试~"):this.showMsg("跳转失败，请升级微信最新版本后重试~~")}catch(e){this.showMsg("跳转失败，请升级微信最新版本后重试！~")}},triggerEventFun:function(e,i,t){this.triggerEvent(e,i,t)},getReportParmas:function(e){var i=this.data.activityData||{},t=i.rewardInfo,o=void 0===t?{}:t,n=i.activityId,r=void 0===n?"":n,a=i.videoId,c={contentid:(void 0===a?"":a)||"",activityid:r||"",type:o.rewardType||0};return e&&(c.source=e),c},clickReport:function(e,i,t){var o={eid:e,eparam:this.getReportParmas(t),pageId:"W_jdgwxcx_video"};i&&(o.event=i),n.ZwReport.click(o)},exposureReport:function(e,i){var t=this.getReportParmas(i);n.ZwReport.exposure({eid:e,eparam:t,pageId:"W_jdgwxcx_video"})},uploadImg:function(e){this.clickReport("W_jdgwxcx_videofans_Receive",e),this.triggerEventFun("showimgupload",{show:!0,type:"bubblePush"})},onLoginTap:function(e){this.clickReport("W_jdgwxcx_videofans_sign",e),this.startLogin()},showMsg:function(e){wx.showToast({title:e,icon:"none",duration:3e3})},doLogin:function(){var e=this;t.getLoginPromise({mode:"forced",isNeedOfficialPin:!0,navigateType:"navigateTo",navBackType:"navigateBack",loginColor:{biz:"livemkt",dpin:0}}).then(function(i){e.triggerEventFun("logined",{code:1,type:"bubblePush"})}).catch(function(i){e.triggerEventFun("logined",{code:201,type:"bubblePush"})})},onClickRule:function(i){this.clickReport("W_jdgwxcx_videofans_ActivityRules",i),(0,e.goto)(this.data.activityData.activityRuleUrl||"")}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/follow-guide/follow-guide.js'});require("pages/video_channel/index/components/follow-guide/follow-guide.js");$gwx11_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_9 || [];
function gz$gwx11_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_9=true;
var x=['./pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'] = [$gwx11_XC_9, './pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'];else __wxAppCode__['pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'] = $gwx11_XC_9( './pages/video_channel/index/components/help-error-cases/help-error-cases.wxml' );
	;__wxRoute = "pages/video_channel/index/components/help-error-cases/help-error-cases";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/help-error-cases/help-error-cases.js";define("pages/video_channel/index/components/help-error-cases/help-error-cases.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=require("../../../../../common/utils"),i=require("../../../common/log");new e.JDComponent({properties:{errorInfo:{type:Object,value:{type:0,nickName:"",headPicUrl:"https://img13.360buyimg.com/imagetools/jfs/t1/170882/20/21784/18285/6161017cE3ddee896/d788d14f9c2d29ee.png",icon:"",tipText:"",btnText:""}},liveInfo:{type:Object,value:{feedId:"",nonceId:"",videoId:"",isLiveClose:!0}},activityId:{type:String,value:""}},data:{},created:function(){this.triggerEventFun=(0,t.debounce)(this.triggerEventFun,200)},methods:{triggerEventFun:function(e,t,i){this.triggerEvent(e,t,i)},showToast:function(e){wx.showToast({title:e,icon:"none",duration:3e3})},getReportParmas:function(e,t){var i=(this.data.liveInfo||{}).videoId,o=void 0===i?"":i,n=(this.data||{}).activityId,s=void 0===n?"":n,a={contentid:o||"",activityid:s||""};return e&&(a.source=e),t&&(a.type=t),a},clickReport:function(e,t,o,n){var s={eid:e,eparam:this.getReportParmas(t,n),pageId:"W_jdgwxcx_video"};o&&(s.event=o),i.ZwReport.click(s)},exposureReport:function(e,t){var o=this.getReportParmas(t);i.ZwReport.exposure({eid:e,eparam:o,pageId:"W_jdgwxcx_video"})},openLiveChannel:function(e){var t=this;try{var i=(this.data||{}).liveInfo,o=(void 0===i?{}:i)||{},n=o.nonceId,s=void 0===n?"":n,a=o.feedId,r=void 0===a?"":a,d=o.videoId,c=void 0===d?"":d;wx.openChannelsLive?s&&r&&c?(wx.openChannelsLive({feedId:r,nonceId:s,finderUserName:c,success:function(){t.clickReport("W_jdgwxcx_videofans_liveAllow",4)},fail:function(e){t.clickReport("W_jdgwxcx_videofans_liveCancel",4)}}),this.exposureReport("W_jdgwxcx_videofans_liveExpo",4)):this.showToast("跳转失败，参数异常请稍后重试~"):this.showToast("跳转失败，请升级微信最新版本后重试~~")}catch(e){this.showToast("跳转失败，请升级微信最新版本后重试！~")}},onBtnTap:function(e){var t=this.data.errorInfo,i=t.type,o=void 0===i?0:i,n=t.expoType,s=void 0===n?0:n;this.clickReport("W_jdgwxcx_videofans_GuestAssistance",null,e,s),2==o?this.openLiveChannel(e):this.triggerEventFun("onassisttap",{status:o,type:"bubblePush"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/help-error-cases/help-error-cases.js'});require("pages/video_channel/index/components/help-error-cases/help-error-cases.js");$gwx11_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_10 || [];
function gz$gwx11_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_10=true;
var x=['./pages/video_channel/index/components/interact-task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_10_1()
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
;g="$gwx11_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/interact-task/index.wxml'] = [$gwx11_XC_10, './pages/video_channel/index/components/interact-task/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/interact-task/index.wxml'] = $gwx11_XC_10( './pages/video_channel/index/components/interact-task/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/interact-task/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/interact-task/index.js";define("pages/video_channel/index/components/interact-task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component.js").JDComponent)({properties:{show:{type:Boolean,default:!1}},behaviors:[],data:{},observers:{},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{onClose:function(){this.triggerEvent("close",{type:"close"})},onButtonClose:function(){this.triggerEvent("close",{type:"button"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/interact-task/index.js'});require("pages/video_channel/index/components/interact-task/index.js");$gwx11_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_11 || [];
function gz$gwx11_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inviteStatus']])
Z([[7],[3,'ruleUrl']])
Z([3,'detail-panel flex-column'])
Z([[2,'=='],[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'rewardType']],[1,4]])
Z([[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'reward']])
Z([[2,'!='],[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_11=true;
var x=['./pages/video_channel/index/components/invite-friend/invite-friend.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_11_1()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
var fCC=_v()
_(oBC,fCC)
if(_oz(z,1,e,s,gg)){fCC.wxVkey=1
}
var cDC=_n('view')
_rz(z,cDC,'class',2,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,3,e,s,gg)){hEC.wxVkey=1
}
else if(_oz(z,4,e,s,gg)){hEC.wxVkey=2
var oFC=_v()
_(hEC,oFC)
if(_oz(z,5,e,s,gg)){oFC.wxVkey=1
}
oFC.wxXCkey=1
}
hEC.wxXCkey=1
_(oBC,cDC)
fCC.wxXCkey=1
}
oBC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/invite-friend/invite-friend.wxml'] = [$gwx11_XC_11, './pages/video_channel/index/components/invite-friend/invite-friend.wxml'];else __wxAppCode__['pages/video_channel/index/components/invite-friend/invite-friend.wxml'] = $gwx11_XC_11( './pages/video_channel/index/components/invite-friend/invite-friend.wxml' );
	;__wxRoute = "pages/video_channel/index/components/invite-friend/invite-friend";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/invite-friend/invite-friend.js";define("pages/video_channel/index/components/invite-friend/invite-friend.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component.js"),i=require("../../../../../common/utils"),e=require("../../../common/object.js"),n=require("../../../../../common/navigator.js"),a=require("../../../common/log");new t.JDComponent({properties:{inviteStatus:{type:Number,value:0,observer:function(t){t&&this.initBasic()}},inviteInfo:{type:Object,value:{inviteId:"",videoName:"京东JD.COM",assistList:[],rewardInfo:{reward:0,rewardType:0,productPic:"",productName:""}}},activityId:{type:String,value:""},videoId:{type:String,value:""},ruleUrl:{type:String,value:""}},data:{lastAssitLens:1,avatarList:[]},created:function(){this.drawReward=(0,i.throttle)(this.drawReward,2e3),this.triggerEventFun=(0,i.debounce)(this.triggerEventFun,200)},methods:{onClickRule:function(t){this.data.ruleUrl&&(0,n.goto)(this.data.ruleUrl)},triggerEventFun:function(t,i,e){this.triggerEvent(t,i,e)},showToast:function(t){wx.showToast({title:t,icon:"none",duration:3e3})},onDrawTap:function(){this.drawReward()},dispatchEvent:function(t){this.triggerEventFun("tapstatus",{status:t,type:"bubblePush"})},drawReward:function(){this.dispatchEvent(1)},onClickMyReward:function(){this.dispatchEvent(2)},onShareInfo:function(t){var i=this.data,e=i.videoId,n=void 0===e?"":e,s=i.activityId,o=void 0===s?"":s,r=i.inviteInfo,d=void 0===r?{}:r;try{a.ZwReport.click({event:t,pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_share",eparam:{type:d.rewardInfo.rewardType||"-100",contentid:n||"-100",activityid:o||"-100"}})}catch(t){}},addPlusIcon:function(t){for(var i={isAdd:!0,headPicUrl:"https://img12.360buyimg.com/imagetools/jfs/t1/170066/3/22748/1699/6155657dE8d204e3c/7b3fcc416831783d.png",nickName:"待邀请"},e=[],n=0;n<t;n++)e.push(i);return e},initBasic:function(){if((0,e.isObjectNotNull)(this.properties.inviteInfo)){var t=this.properties.inviteInfo,i=t.assistList,n=void 0===i?[]:i,a=t.assistNum,s=void 0===a?0:a,o=t.completeAssistNum,r=void 0===o?0:o,d=t.completionFlag,c=void 0!==d&&d,u=t.lotteryFlag,v=void 0!==u&&u,l=[],h=Math.ceil(s-r);n&&n.length?(l=l.concat(n),h>0?l=l.concat(this.addPlusIcon(h)):0!=h||v||c||(h=1,l=l.concat(this.addPlusIcon(1)))):l=this.addPlusIcon(+s),this.setData({lastAssitLens:h,avatarList:l})}else this.setData({inviteStatus:0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/invite-friend/invite-friend.js'});require("pages/video_channel/index/components/invite-friend/invite-friend.js");$gwx11_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_12 || [];
function gz$gwx11_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canShowChanelLive']])
Z([3,'handleClick'])
Z([3,'video-container'])
Z([[7],[3,'liveInfo']])
Z([[2,'!'],[[7],[3,'canShowChanelLive']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_12=true;
var x=['./pages/video_channel/index/components/living-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_12_1()
var oHC=_n('view')
var lIC=_v()
_(oHC,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
}
else{lIC.wxVkey=2
var aJC=_mz(z,'view',['bindtap',1,'class',1,'data-liveinfo',2],[],e,s,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,4,e,s,gg)){tKC.wxVkey=1
}
tKC.wxXCkey=1
_(lIC,aJC)
}
lIC.wxXCkey=1
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/living-video/index.wxml'] = [$gwx11_XC_12, './pages/video_channel/index/components/living-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/living-video/index.wxml'] = $gwx11_XC_12( './pages/video_channel/index/components/living-video/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/living-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/living-video/index.js";define("pages/video_channel/index/components/living-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),n=require("../../../common/common"),o=require("../../../../../common/utils"),i=require("../../../common/log"),t=getApp().systemInfo.SDKVersion,r={data:{canShowChanelLive:(0,o.compareVersion)(t,"2.29.0")>=0},created:function(){},ready:function(){var e=this.properties.liveInfo;i.ZwReport.exposure({eid:"W_jdgwxcx_video_LiveCardExpo",page_no:"3600",eparam:{contentid:e.channelId}})},detached:function(){},computed:{canShowChanelLive:function(){return console.log("currentVersion---",t,(0,o.compareVersion)(t,"2.29.0")),(0,o.compareVersion)(t,"2.29.0")>=0}},properties:{liveInfo:{type:Object,value:{}}},methods:{handleClick:function(e){var o=e.currentTarget.dataset.liveinfo;console.log("---this.liveInfo---",o),(0,n.openLive)(o,function(e){i.ZwReport.click({eid:"W_jdgwxcx_video_LiveCard",eparam:{contentid:o.channelId,status:e}})})},handleChannelClick:function(e){var n=e.currentTarget.dataset.liveinfo;i.ZwReport.click({eid:"W_jdgwxcx_video_LiveCard",eparam:{contentid:n.channelId,status:1}})}}};new e.JDComponent(r);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/living-video/index.js'});require("pages/video_channel/index/components/living-video/index.js");$gwx11_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_13 || [];
function gz$gwx11_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'disable']],[1,0]])
Z([3,'major-book-container'])
Z([3,'handleContentClick'])
Z([3,'video-content'])
Z([[7],[3,'bookInfo']])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'bookInfo']],[3,'headUrl']],[3,');']])
Z([[6],[[7],[3,'bookInfo']],[3,'linkUrl']])
Z([[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'showFlag']],[1,'0']])
Z([3,'handleClick'])
Z([3,'video-actions'])
Z(z[4])
Z([[6],[[7],[3,'bookInfo']],[3,'startTimeStr']])
Z([3,'button-primary'])
Z([[6],[[7],[3,'bookInfo']],[3,'reserveFlag']])
Z([[2,'!'],[[6],[[7],[3,'bookInfo']],[3,'reserveFlag']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_13=true;
var x=['./pages/video_channel/index/components/major-book-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_13_1()
var bMC=_v()
_(r,bMC)
if(_oz(z,0,e,s,gg)){bMC.wxVkey=1
var oNC=_n('view')
_rz(z,oNC,'class',1,e,s,gg)
var oPC=_mz(z,'view',['bindtap',2,'class',1,'data-bookinfo',2,'style',3],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,6,e,s,gg)){fQC.wxVkey=1
}
fQC.wxXCkey=1
_(oNC,oPC)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,7,e,s,gg)){xOC.wxVkey=1
var cRC=_mz(z,'view',['catchtap',8,'class',1,'data-bookinfo',2],[],e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,11,e,s,gg)){hSC.wxVkey=1
}
var oTC=_n('view')
_rz(z,oTC,'class',12,e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,13,e,s,gg)){cUC.wxVkey=1
}
var oVC=_v()
_(oTC,oVC)
if(_oz(z,14,e,s,gg)){oVC.wxVkey=1
}
cUC.wxXCkey=1
oVC.wxXCkey=1
_(cRC,oTC)
hSC.wxXCkey=1
_(xOC,cRC)
}
xOC.wxXCkey=1
_(bMC,oNC)
}
bMC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/major-book-video/index.wxml'] = [$gwx11_XC_13, './pages/video_channel/index/components/major-book-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/major-book-video/index.wxml'] = $gwx11_XC_13( './pages/video_channel/index/components/major-book-video/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/major-book-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/major-book-video/index.js";define("pages/video_channel/index/components/major-book-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=require("../../../common/log"),t=require("../../../common/common"),r={data:{},ready:function(){var e=this.properties.bookInfo;o.ZwReport.exposure({eid:"W_jdgwxcx_video_BookCardExpo",page_no:"3600",eparam:{contentid:e.channelId,button:e.reserveFlag?1:2}})},detached:function(){},computed:{},properties:{bookInfo:{type:Object,value:{}}},methods:{handleClick:function(e){var r=this,n=e.currentTarget.dataset.bookinfo;console.log("this.data.bookInfo",n),n.reserveFlag||(0,t.reserveVideo)(n,function(e){1==e&&r.triggerEvent("refreshbook"),o.ZwReport.click({eid:"W_jdgwxcx_video_BookCard",eparam:{contentid:n.channelId,status:e}})})},handleContentClick:function(e){console.log("this.data.bookInfo",this);var t=e.currentTarget.dataset.bookinfo;t.linkUrl&&(this.$goto(t.linkUrl),o.ZwReport.click({eid:"W_jdgwxcx_video_ArticleBookCard",eparam:{url:t.linkUrl}}))}}};new e.JDComponent(r);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/major-book-video/index.js'});require("pages/video_channel/index/components/major-book-video/index.js");$gwx11_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_14 || [];
function gz$gwx11_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'major-video-container'])
Z([[6],[[7],[3,'liveInfo']],[3,'liveSkus']])
Z([3,'handleClick'])
Z([3,'major-video-sku-container'])
Z([[7],[3,'liveInfo']])
Z(z[1])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[2,'!'],[[6],[[7],[3,'liveInfo']],[3,'liveSkus']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_14=true;
var x=['./pages/video_channel/index/components/major-live-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_14_1()
var aXC=_n('view')
_rz(z,aXC,'class',0,e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,1,e,s,gg)){tYC.wxVkey=1
var b1C=_mz(z,'view',['bindtap',2,'class',1,'data-liveinfo',2],[],e,s,gg)
var o2C=_v()
_(b1C,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_v()
_(c6C,o8C)
if(_oz(z,7,f5C,o4C,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
return c6C
}
o2C.wxXCkey=2
_2z(z,5,x3C,e,s,gg,o2C,'item','index','*this')
_(tYC,b1C)
}
var eZC=_v()
_(aXC,eZC)
if(_oz(z,8,e,s,gg)){eZC.wxVkey=1
}
tYC.wxXCkey=1
eZC.wxXCkey=1
_(r,aXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/major-live-video/index.wxml'] = [$gwx11_XC_14, './pages/video_channel/index/components/major-live-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/major-live-video/index.wxml'] = $gwx11_XC_14( './pages/video_channel/index/components/major-live-video/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/major-live-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/major-live-video/index.js";define("pages/video_channel/index/components/major-live-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=require("../../../common/common"),n=require("../../../common/log");new e.JDComponent({data:{},created:function(){},ready:function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];var e=this.properties.liveInfo;n.ZwReport.exposure({eid:"W_jdgwxcx_video_LiveCardExpo",page_no:"3600",eparam:{contentid:e.channelId}})},detached:function(){},computed:{},properties:{liveInfo:{type:Object,value:{}}},methods:{handleClick:function(e){var t=e.currentTarget.dataset.liveinfo;console.log("---this.liveInfo---",t),(0,o.openLive)(t,function(e){n.ZwReport.click({eid:"W_jdgwxcx_video_LiveCard",eparam:{contentid:t.channelId,status:e}})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/major-live-video/index.js'});require("pages/video_channel/index/components/major-live-video/index.js");$gwx11_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_15 || [];
function gz$gwx11_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'couponItem'])
Z([3,'coupon-right flex-column'])
Z([[7],[3,'useRange']])
Z([[7],[3,'useTimeRange']])
Z([3,'productItem'])
Z([3,'discountItem'])
Z([[7],[3,'reward']])
Z([[2,'!='],[[7],[3,'type']],[1,1]])
Z([[7],[3,'validTime']])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,1]])
Z([3,'img-size open-package-mask flex-column'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,4]],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productPic']]])
Z([[2,'!='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,2]])
Z([3,'detail-panel flex-column list-detail'])
Z([3,'justify-content: normal;'])
Z([[6],[[7],[3,'rewardList']],[3,'length']])
Z([3,'rewardItem'])
Z([[7],[3,'rewardList']])
Z([3,'index'])
Z([[2,'||'],[[6],[[7],[3,'rewardItem']],[3,'secondTitle']],[[6],[[7],[3,'rewardItem']],[3,'productDesc']]])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,3]])
Z([3,'detail-panel flex-column'])
Z([[2,'=='],[[7],[3,'rewardType']],[1,3]])
Z([[10],[[7],[3,'couponInfo']]])
Z(z[0])
Z([[2,'=='],[[7],[3,'rewardType']],[1,4]])
Z([[10],[[7],[3,'productInfo']]])
Z(z[4])
Z([[2,'||'],[[2,'=='],[[7],[3,'rewardType']],[1,1]],[[2,'=='],[[7],[3,'rewardType']],[1,2]]])
Z([[10],[[7],[3,'discountItem']]])
Z(z[5])
Z([[7],[3,'btnMainName']])
Z([[7],[3,'btnSubName']])
Z([[2,'!='],[[7],[3,'rewardStatus']],[1,0]])
Z([3,'onCloseAddress'])
Z([3,'top: 33%'])
Z([[6],[[7],[3,'addressInfo']],[3,'showAddress']])
Z([[7],[3,'activityId']])
Z([[6],[[7],[3,'addressInfo']],[3,'addressFlag']])
Z([[6],[[7],[3,'addressInfo']],[3,'data']])
Z([3,'onAddressSubmit'])
Z([[6],[[7],[3,'addressInfo']],[3,'encryptRewardValue']])
Z([[6],[[7],[3,'liveInfo']],[3,'videoId']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_15=true;
var x=['./pages/video_channel/index/components/my-reward/my-reward.wxml'];d_[x[0]]={}
d_[x[0]]["couponItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':couponItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["productItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':productItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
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
d_[x[0]]["discountItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':discountItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
var oD=_v()
_(oB,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,8,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var o0C=_v()
_(r,o0C)
if(_oz(z,9,e,s,gg)){o0C.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',10,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,11,e,s,gg)){aBD.wxVkey=1
}
else{aBD.wxVkey=2
var tCD=_v()
_(aBD,tCD)
if(_oz(z,12,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
}
aBD.wxXCkey=1
_(o0C,lAD)
}
else if(_oz(z,13,e,s,gg)){o0C.wxVkey=2
var eDD=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,16,e,s,gg)){bED.wxVkey=1
var oFD=_v()
_(bED,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_v()
_(cJD,oLD)
if(_oz(z,20,fID,oHD,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
return cJD
}
oFD.wxXCkey=2
_2z(z,18,xGD,e,s,gg,oFD,'rewardItem','index','index')
}
else{bED.wxVkey=2
}
bED.wxXCkey=1
_(o0C,eDD)
}
else if(_oz(z,21,e,s,gg)){o0C.wxVkey=3
var cMD=_n('view')
_rz(z,cMD,'class',22,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,23,e,s,gg)){oND.wxVkey=1
var tQD=_v()
_(oND,tQD)
var eRD=_oz(z,25,e,s,gg)
var bSD=_gd(x[0],eRD,e_,d_)
if(bSD){
var oTD=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
tQD.wxXCkey=3
bSD(oTD,oTD,tQD,gg)
gg.f=cur_globalf
}
else _w(eRD,x[0],121,26)
}
else if(_oz(z,26,e,s,gg)){oND.wxVkey=2
var xUD=_v()
_(oND,xUD)
var oVD=_oz(z,28,e,s,gg)
var fWD=_gd(x[0],oVD,e_,d_)
if(fWD){
var cXD=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
xUD.wxXCkey=3
fWD(cXD,cXD,xUD,gg)
gg.f=cur_globalf
}
else _w(oVD,x[0],124,26)
}
else if(_oz(z,29,e,s,gg)){oND.wxVkey=3
var hYD=_v()
_(oND,hYD)
var oZD=_oz(z,31,e,s,gg)
var c1D=_gd(x[0],oZD,e_,d_)
if(c1D){
var o2D=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
hYD.wxXCkey=3
c1D(o2D,o2D,hYD,gg)
gg.f=cur_globalf
}
else _w(oZD,x[0],127,26)
}
else{oND.wxVkey=4
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,32,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(cMD,aPD)
if(_oz(z,33,e,s,gg)){aPD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
aPD.wxXCkey=1
_(o0C,cMD)
}
else if(_oz(z,34,e,s,gg)){o0C.wxVkey=4
}
var l3D=_mz(z,'popup',['bindclose',35,'contentStyle',1,'show',2],[],e,s,gg)
var a4D=_mz(z,'add-address',['activityId',38,'addressFlag',1,'addressInfo',2,'bindaddstatus',3,'encryptValue',4,'videoId',5],[],e,s,gg)
_(l3D,a4D)
_(r,l3D)
o0C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/my-reward/my-reward.wxml'] = [$gwx11_XC_15, './pages/video_channel/index/components/my-reward/my-reward.wxml'];else __wxAppCode__['pages/video_channel/index/components/my-reward/my-reward.wxml'] = $gwx11_XC_15( './pages/video_channel/index/components/my-reward/my-reward.wxml' );
	;__wxRoute = "pages/video_channel/index/components/my-reward/my-reward";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/my-reward/my-reward.js";define("pages/video_channel/index/components/my-reward/my-reward.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){function e(e,t){var i=[],a=!0,o=!1,d=void 0;try{for(var r,n=e[Symbol.iterator]();!(a=(r=n.next()).done)&&(i.push(r.value),!t||i.length!==t);a=!0);}catch(e){o=!0,d=e}finally{try{!a&&n.return&&n.return()}finally{if(o)throw d}}return i}return function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index.js")),o=require("../../../common/object"),d=require("../../../../../bases/component.js"),r=require("../../../../../common/utils"),n=require("../../../../../common/navigator.js"),s=require("../../../common/log"),c=require("../../../../../common/fe_report/usability");new d.JDComponent({properties:{drawType:{type:Number,value:0},activityData:{type:Object,value:{}},liveInfo:{type:Object,value:{feedId:"",nonceId:"",videoId:"",videoName:"",isLiveClose:!0}},rewardStatus:{type:Number,value:0,observer:function(e){8==e||9==e?this.drawReward():2==e?this.fetRewardList(0,!0):4==e||6==e?this.fetchSingleReward(1):5==e||7==e?this.fetchSingleReward(2):1==e&&this.exposureReport("W_jdgwxcx_videofans_lotteryExpo",1)}},activityId:{type:String,value:""},inviteLevel:{type:String,value:""}},store:{addressInfo:{data:{name:"",address:"",mobile:""},encryptRewardValue:"",addressFlag:0}},data:{addressInfo:{showAddress:!1,addressFlag:-1,data:{name:"",mobile:"",address:""},encryptRewardValue:""},rewardList:[],rewardType:-1,videoName:"京东JD.COM",couponInfo:{usageThreshold:"",useTimeRange:"",useRange:"",quota:0,isMax:!1},productInfo:{productPic:"",productName:"",encryptRewardValue:""},discountItem:{reward:0,type:-1,unitName:"",validTime:""},videoId:"",btnMainType:0,btnMainName:"",btnSubType:0,btnSubName:""},created:function(){this.drawReward=(0,r.throttle)(this.drawReward,3e3),this.fetRewardList=(0,r.throttle)(this.fetRewardList,3e3),this.triggerEventFun=(0,r.debounce)(this.triggerEventFun,200)},methods:{setStore:function(e){var t=this.store||{};this.store=Object.assign({},t,e)},getStore:function(e){var t=this.store||{};return e?t[e]:t},openLiveChannel:function(e){var t=this;try{var i=this.data.liveInfo||{},a=i.nonceId,o=void 0===a?"":a,d=i.feedId,r=void 0===d?"":d,n=i.videoId,s=void 0===n?"":n;wx.openChannelsLive?o&&r&&s?(wx.openChannelsLive({feedId:r,nonceId:o,finderUserName:s,success:function(i){t.clickReport(e,"W_jdgwxcx_videofans_liveAllow")},fail:function(i){t.clickReport(e,"W_jdgwxcx_videofans_liveCancel")}}),this.exposureReport("W_jdgwxcx_videofans_liveExpo",e)):this.showToast("跳转失败，参数异常请稍后重试~"):this.showToast("跳转失败，请升级微信最新版本后重试~~")}catch(e){this.showToast("跳转失败，请升级微信最新版本后重试！~")}},triggerEventFun:function(e,t,i){this.triggerEvent(e,t,i)},showToast:function(e){wx.showToast({title:e,icon:"none",duration:3e3})},dispatchBtnEvent:function(e,t){if(1==e)this.openLiveChannel(t);else if(2==e||5==e){this.exposureReport("W_jdgwxcx_videofans_addressExpo");var a=this.getStore("addressInfo")||{};this.setData({addressInfo:i({},a,{showAddress:!0})})}},onCloseAddress:function(){this.setData({"addressInfo.showAddress":!1})},onBtnTap:function(e){var t=this.data,i=t.btnMainType,a=void 0===i?0:i,o=t.rewardType,d=void 0===o?0:o,r=t.activityId,n=void 0===r?"":r,c=t.videoId,v=void 0===c?"":c,u=t.rewardStatus,p=void 0===u?0:u,l=e.target.dataset.type,f=void 0===l?0:l,y=0;if(3==p?y=1:6==p||7==p?y=3:4!=p&&5!=p||(y=2),1==f)this.dispatchBtnEvent(a,1),s.ZwReport.click({event:e,pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveMain",eparam:{source:y,type:d,status:a,activityid:n,contentid:v}});else if(2==f){var w=this.data.btnSubType,m=void 0===w?0:w;this.dispatchBtnEvent(m,2),s.ZwReport.click({event:e,pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveSub",eparam:{source:y,type:d,status:m,activityid:n,contentid:v}})}},onDrawReward:function(e){this.clickReport(1,"W_jdgwxcx_videofans_lottery",e),this.drawReward(!0)},getReportParmas:function(e,t){var i=this.data,a=i.activityId,o=void 0===a?"":a,d=i.liveInfo,r=void 0===d?{}:d,n=i.activityData,s=void 0===n?{}:n,c=0,v=o;try{o||(v=s.activityId),c=s.rewardInfo.rewardType}catch(e){}t&&(c=t);var u={type:c,activityid:v,contentid:r.videoId||""};return e&&(u.source=e),u},clickReport:function(e,t,i,a){var o=this.getReportParmas(e,a);s.ZwReport.click({eid:t,event:i,eparam:o,pageId:"W_jdgwxcx_video"})},exposureReport:function(e,t){var i=this.getReportParmas(t);s.ZwReport.exposure({eid:e,eparam:i,pageId:"W_jdgwxcx_video"})},onClickRule:function(e){try{this.data.activityData.activityRuleUrl&&(0,n.goto)(this.data.activityData.activityRuleUrl||"")}catch(e){}},onClickMyReward:function(e){this.clickReport(1,"W_jdgwxcx_videofans_myPrizes",e),this.fetRewardList(0,!0)},onItemTap:function(e){var t=e.target.dataset,a=t.url,o=void 0===a?"":a,d=t.type,r=void 0===d?-1:d,s=t.address,c=void 0===s?{}:s;4!=r?(this.clickReport(null,"W_jdgwxcx_videofans_ViewPrizes",e,r),this.$setTimeout(function(){(0,n.goto)(o)},500)):(this.clickReport(null,"W_jdgwxcx_videofans_fillinAddress",e),this.exposureReport("W_jdgwxcx_videofans_addressExpo"),this.setData({addressInfo:i({},c,{showAddress:!0})}))},getItemIcon:function(e){return 1==e?"https://img10.360buyimg.com/imagetools/jfs/t1/197240/9/10252/4386/61504716E848abc76/4b1030e7622f4aef.png":2==e?"https://img10.360buyimg.com/imagetools/jfs/t1/107681/3/18592/4793/61504717Ee4cd9562/ac20cd4866835072.png":3==e?"https://img11.360buyimg.com/imagetools/jfs/t1/211563/5/2284/4594/61504717E84441e6e/f80c3120f73a8197.png":""},fetchSingleReward:function(e){var t=this,o=this.data,d=o.activityId,r=void 0===d?"":d,n=o.inviteLevel,c=void 0===n?0:n,v=o.liveInfo,u=void 0===v?{}:v,p=u.videoId,l=void 0===p?"":p,f=u.isLiveClose,y=void 0!==f&&f,w=u.videoName,m=void 0===w?"":w;a.default.getRewardDetailList({activityId:r,activityType:e}).then(function(a){if("string"==typeof a||"number"==typeof a){"string"==typeof a&&t.showToast(a);var o=0,d=0;y?o=1==c?4:3:(o=1,d=1==c?4:3);var n=[t.getBtnName(o),t.getBtnName(d)],v=n[0],u=n[1];t.setData({videoName:m,btnMainType:o,btnSubType:d,activityId:r,btnSubName:u,btnMainName:v,rewardStatus:3,rewardType:"number"==typeof a?-1:-2}),s.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveExpo",eparam:{type:6,activityid:r,contentid:l,source:e}})}else{var p=a[0]||{},f=p.rewardType,w=void 0===f?-1:f,g=p.reward,h=void 0===g?0:g,b=p.validTime,x=void 0===b?"":b,I=p.addressFlag,_=void 0===I?0:I,R=p.productPic,T=void 0===R?"":R,S=p.productName,N=void 0===S?"":S,j=p.mobile,W=void 0===j?"":j,D=p.address,E=void 0===D?"":D,L=p.name,M=void 0===L?"":L,B=p.title,A=void 0===B?"":B,C=p.usageThreshold,F=void 0===C?"":C,V=p.secondTitle,k=void 0===V?"":V,q=p.encryptRewardValue,P=void 0===q?"":q,O={reward:0,type:-1,unitName:"",validTime:""},Z={},z={};if(1==w)O=i({},O,{reward:h,type:w,unitName:"京豆"});else if(2==w)O=i({},O,{reward:h,validTime:x,unitName:"红包",type:w});else if(3==w)Z={quota:h,useRange:k,usageThreshold:F?"满"+F+"可用":A||"",useTimeRange:x,isMax:(""+h).length>=4};else if(4==w){z={productPic:T,productName:N};var U=t.getStore().addressInfo,J=void 0===U?{}:U;t.setStore({addressInfo:i({},J,{name:M,mobile:W,address:E,addressFlag:_,encryptRewardValue:P})})}var $=0,G=0;4==w?($=1==_?5:2,G=1==c?4:3):y?$=1==c?4:3:($=1,G=1==c?4:3);var H=[t.getBtnName($),t.getBtnName(G)],K=H[0],Q=H[1];t.setData({videoName:m,couponInfo:Z,activityId:r,btnMainType:$,btnSubType:G,btnSubName:Q,rewardType:w,btnMainName:K,productInfo:z,discountItem:O,rewardStatus:3}),s.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveExpo",eparam:{type:w,activityid:r,contentid:l,source:e}})}})},fetRewardList:function(e,t){var d=this,r=this.data.activityId,n=void 0===r?"":r;a.default.getRewardDetailList({activityId:n,activityType:e}).then(function(e){if(t&&d.exposureReport("W_jdgwxcx_videofans_ViewPrizesExpo"),"string"==typeof e||"number"==typeof e)"string"==typeof e&&d.showToast(e),d.setData({activityId:n,rewardStatus:2,rewardList:[]});else{var a=e.reduce(function(e,t){if((0,o.isObjectNotNull)(t)){var a=t.rewardType,r=void 0===a?-1:a,n=d.getItemIcon(r)||"",s="去查看",c=t.title||["","京豆","红包","优惠券"][r]||"",v={};4==r&&(v={data:{name:t.name||"",address:t.address||"",mobile:t.mobile||""},encryptRewardValue:t.encryptRewardValue||"",addressFlag:t.addressFlag},s=1==t.addressFlag?"去查看":"填写地址"),e.push(i({},t,{addressInfo:v,icon:n,title:c,btnText:s}))}return e},[]);d.setData({activityId:n,rewardList:a,rewardStatus:2})}})},onAddressSubmit:function(e){var t=e.detail||{},i=t.status,a=void 0===i?0:i,o=t.addressInfo,d=void 0===o?{}:o,r=this.data.rewardStatus,n=void 0===r?0:r;1==a&&(2==n?(this.setData({addressInfo:{}}),this.fetRewardList(0,!1)):3==n&&this.setData({btnMainType:5,btnMainName:"去查看"}),this.setStore({addressInfo:{data:{name:d.name||"",address:d.address||"",mobile:d.mobile||""},encryptRewardValue:d.encryptRewardValue||"",addressFlag:1}}))},getBtnName:function(e){return["","去看直播","填写地址","分享好友来玩","分享再领福利","去查看"][e]},getBtnType:function(e,t,i,a){var o=(this.data.liveInfo||{}).isLiveClose,d=2==a,r=0,n=0,s=!(void 0!==o&&o);return e?(r=2,n=s?1:t||i||d?3:4):s?(r=1,n=t||i||d?3:4):r=t?3:i||d?3:4,[r,n]},drawReward:function(){var d=this,r=this.data,n=r.drawType,v=void 0===n?"":n,u=r.activityId,p=void 0===u?"":u,l=r.liveInfo,f=(void 0===l?{}:l).videoId,y=void 0===f?"":f;a.default.drawReward({activityId:p,assignmentType:v},!0).then(function(a){if("object"===(void 0===a?"undefined":t(a))){var r=a.data,n=void 0===r?{}:r,u=a.subCode,l=void 0===u?1:u,f=n||{},w=f.hbInfo,m=void 0===w?{}:w,g=f.rewardType,h=void 0===g?-1:g,b=f.couponInfo,x=void 0===b?{}:b,I=f.productInfo,_=void 0===I?{}:I,R=f.videoName,T=void 0===R?"":R,S=f.fissionActivitySwitch,N=void 0===S?0:S,j=f.userFissionActivityStatus,W=void 0===j?0:j;if(0==l){var D={reward:0,type:-1,unitName:"",validTime:""},E={};1==h?D=i({},D,{type:h,reward:n.quantity,unitName:"京豆"}):2==h?D=i({},D,{unitName:"红包",type:h,reward:m.discount,validTime:m.validTime}):3==h&&(E=i({},x,{usageThreshold:x.usageThreshold?"满"+x.usageThreshold+"可用":"",isMax:(""+x.quota).length>=4})),(0,c.umpBiz)({bizid:1489,operation:30,result:100,message:"福利领取中奖按钮："+(0,o.convertToString)({data:n,rewardType:h,fissionActivitySwitch:N,userFissionActivityStatus:W,subCode:l,drawType:v})});var L=d.getBtnType(4==h,0==N,1==W,v),M=e(L,2),B=M[0],A=M[1],C=[d.getBtnName(B),d.getBtnName(A)],F=C[0],V=C[1];d.setData({videoId:y,videoName:T,activityId:p,btnMainType:B,btnSubType:A,btnSubName:V,btnMainName:F,productInfo:_,discountItem:D,rewardStatus:3,couponInfo:E,rewardType:n.rewardType}),s.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveExpo",eparam:{type:h,activityid:p,contentid:y,source:1}});var k=d.getStore().addressInfo,q=void 0===k?{}:k;d.setStore({addressInfo:i({},q,{addressFlag:0,encryptRewardValue:_.encryptRewardValue||""})})}else{var P=d.getBtnType(!1,0==N,1==W,v),O=e(P,2),Z=O[0],z=O[1];(0,c.umpBiz)({bizid:1489,operation:30,result:101,message:"福利领取未中奖按钮："+(0,o.convertToString)({data:n,rewardType:h,fissionActivitySwitch:N,userFissionActivityStatus:W,subCode:l,drawType:v})});var U=[d.getBtnName(Z),d.getBtnName(z)],J=U[0],$=U[1];d.setData({videoId:y,videoName:T,activityId:p,btnSubName:$,btnMainName:J,btnMainType:Z,btnSubType:z,rewardStatus:3,rewardType:-1}),s.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveExpo",eparam:{type:5,activityid:p,contentid:y,source:1}})}}else d.setData({activityId:p}),d.showToast(a)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/my-reward/my-reward.js'});require("pages/video_channel/index/components/my-reward/my-reward.js");$gwx11_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_16 || [];
function gz$gwx11_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([[2,'?:'],[[7],[3,'isLiveCover']],[1,'live-cover-container'],[1,'small-video-container']])
Z([[7],[3,'smallVideoInfo']])
Z([[2,'||'],[[7],[3,'dongGuideDialogShow']],[[2,'!'],[[7],[3,'canShowChanelVideo']]]])
Z([[7],[3,'canShowChanelVideo']])
Z(z[3])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLiveCover']]],[[2,'==='],[[6],[[7],[3,'smallVideoInfo']],[3,'type']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_16=true;
var x=['./pages/video_channel/index/components/small-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_16_1()
var e6D=_mz(z,'view',['bindtap',0,'class',1,'data-smallvideoinfo',1],[],e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,3,e,s,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,4,e,s,gg)){o8D.wxVkey=1
}
var x9D=_v()
_(e6D,x9D)
if(_oz(z,5,e,s,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(e6D,o0D)
if(_oz(z,6,e,s,gg)){o0D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
x9D.wxXCkey=1
o0D.wxXCkey=1
_(r,e6D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/small-video/index.wxml'] = [$gwx11_XC_16, './pages/video_channel/index/components/small-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/small-video/index.wxml'] = $gwx11_XC_16( './pages/video_channel/index/components/small-video/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/small-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/small-video/index.js";define("pages/video_channel/index/components/small-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=require("../../../common/common"),d=require("../../../../../common/utils"),i=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var d in e)Object.prototype.hasOwnProperty.call(e,d)&&(o[d]=e[d]);return o.default=e,o}(require("../../../../../common/toast/toast")),t=require("../../../common/log"),n=getApp().systemInfo.SDKVersion,c={data:{canShowChanelVideo:(0,d.compareVersion)(n,"2.25.1")>=0},created:function(){},computed:{},ready:function(){var e=this.properties.smallVideoInfo;t.ZwReport.exposure({eid:1===e.type?"W_jdgwxcx_video_NoticeVideoExpo":"W_jdgwxcx_video_RecVideoExpo",eparam:{contentid:e.videoId,feedid:e.feedId}})},detached:function(){},properties:{smallVideoInfo:{type:Object,value:{}},isLiveCover:{type:Boolean},dongGuideDialogShow:{type:Boolean}},methods:{handleClick:function(e){console.log("this.data.skuinfo",this);var d=e.currentTarget.dataset.smallvideoinfo;this.data.canShowChanelVideo?t.ZwReport.click({eid:1===d.type?"W_jdgwxcx_video_NoticeVideo":"W_jdgwxcx_video_RecVideo",eparam:{contentid:d.videoId,feedid:d.feedId,status:1}}):(0,o.openChannelsActivity)({channelId:d.videoId,feedId:d.feedId},function(e,o){t.ZwReport.click({eid:1===d.type?"W_jdgwxcx_video_NoticeVideo":"W_jdgwxcx_video_RecVideo",eparam:{contentid:d.videoId,feedid:d.feedId,status:e}}),2===e&&5!=o.errCode&&i.show({icon:"none",content:"系统开小差了，请稍后试试~"})})}}};new e.JDComponent(c);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/small-video/index.js'});require("pages/video_channel/index/components/small-video/index.js");$gwx11_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_17 || [];
function gz$gwx11_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_17=true;
var x=['./pages/video_channel/index/components/upload-img/upload-img.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_17_1()
var cBE=_n('live-loading')
_rz(z,cBE,'show',0,e,s,gg)
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/upload-img/upload-img.wxml'] = [$gwx11_XC_17, './pages/video_channel/index/components/upload-img/upload-img.wxml'];else __wxAppCode__['pages/video_channel/index/components/upload-img/upload-img.wxml'] = $gwx11_XC_17( './pages/video_channel/index/components/upload-img/upload-img.wxml' );
	;__wxRoute = "pages/video_channel/index/components/upload-img/upload-img";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/upload-img/upload-img.js";define("pages/video_channel/index/components/upload-img/upload-img.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),i=require("../../../../../common/utils"),o=require("../../../common/log"),a=require("../../../common/object"),s=require("../../../../../common/fe_report/usability");new e.JDComponent({properties:{videoId:{type:String,value:""},actId:{type:String,value:""},endTime:{type:String,value:""}},data:{showLoading:!1},created:function(){this.triggerEventFun=(0,i.debounce)(this.triggerEventFun,200)},methods:{showLoading:function(){var e=this.data.showLoading,t=void 0!==e&&e;t||this.setData({showLoading:!0})},hideLoading:function(){var e=this.data.showLoading;void 0!==e&&e&&this.setData({showLoading:!1})},clickReport:function(e,t){var i=this.data,a=i.actId,s=void 0===a?"":a,n=i.videoId,r=void 0===n?"":n;o.ZwReport.click({eid:e,event:t,pageId:"W_jdgwxcx_video",eparam:{contentid:r||"",activityid:s||""}})},triggerEventFun:function(e,t,i){this.triggerEvent(e,t,i)},showToast:function(e){wx.showToast({title:e,icon:"none",duration:3e3})},triggerRes:function(e){this.triggerEventFun("uploadstatus",{status:e,type:"bubblePush"})},onClose:function(e){this.clickReport("W_jdgwxcx_videofans_pictureCancel",e),this.triggerRes(0)},onUploadImgXcx:function(e){this.clickReport("W_jdgwxcx_videofans_pictureUpload",e);var t=this;wx.chooseImage({count:1,sizeType:["compressed"],sourceType:["album"],success:function(e){if(/(ok|cancel)$/.test(e.errMsg)&&e.tempFilePaths[0]){var i=e.tempFilePaths[0]||"";t.toBase64Xcx(i)}else t.triggerRes(2),t.showToast("选取图片失败，请重新选取~")},fail:function(e){t.triggerRes(2),t.showToast("选取图片失败，请重新选取~~")}})},toBase64Xcx:function(e){var t=this;this.showLoading(),wx.getFileSystemManager().readFile({filePath:e,encoding:"base64",success:function(e){t.uploadByApi(e.data)},fail:function(e){t.hideLoading(),t.triggerRes(2),t.showToast("选取图片失败，请重新选取!~")}})},uploadByApi:function(e){var i=this,o=this.data,a=o.endTime,s=void 0===a?"":a,n=o.actId,r=void 0===n?"":n;t.default.uploadImage(e,s).then(function(e){var t=e||{},o=t.code,a=void 0===o?1:o,s=t.subCode,n=void 0===s?1:s,d=t.data,c=void 0===d?"":d,u=t.message,g=void 0===u?"":u;0==a&&0==n&&c?i.authFans(c,r):(i.hideLoading(),i.triggerRes(2),i.showToast(g||"上传失败，请再试一次~"))}).catch(function(e){i.hideLoading(),i.triggerRes(2),i.showToast("上传失败，请再试一次!~")})},authFans:function(e,i){var o=this,n={imageUrl:e,activityId:i};t.default.authFansRes(n).then(function(e){var t=e||{},i=t.code,r=void 0===i?1:i,d=t.subCode,c=void 0===d?1:d,u=t.message,g=void 0===u?"":u,h=t.data,v=void 0!==h&&h;0==r&&0==c&&v?o.triggerRes(1):((0,s.umpBiz)({bizid:1489,operation:28,result:500,message:"AuthFansError："+(0,a.convertToString)({data:v,code:r,message:g,subCode:c,params:n})}),o.triggerRes(2),o.showToast(g||"识别失败，请检查截图!~")),o.hideLoading()}).catch(function(e){(0,s.umpBiz)({bizid:1489,operation:28,result:404,message:"AuthFansError："+(0,a.convertToString)({params:n,error:(0,a.getCodeAndMessage)(e)})}),o.showToast("识别失败，请检查截图~~"),o.triggerRes(2),o.hideLoading()})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/upload-img/upload-img.js'});require("pages/video_channel/index/components/upload-img/upload-img.js");$gwx11_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_18 || [];
function gz$gwx11_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([3,'group-container'])
Z([[7],[3,'groupInfo']])
Z([[6],[[7],[3,'groupInfo']],[3,'qrcode']])
Z([[2,'!'],[[6],[[7],[3,'groupInfo']],[3,'qrcode']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_18=true;
var x=['./pages/video_channel/index/components/video-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_18_1()
var oDE=_mz(z,'view',['bindtap',0,'class',1,'data-groupinfo',1],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,3,e,s,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(oDE,oFE)
if(_oz(z,4,e,s,gg)){oFE.wxVkey=1
}
cEE.wxXCkey=1
oFE.wxXCkey=1
_(r,oDE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/video-group/index.wxml'] = [$gwx11_XC_18, './pages/video_channel/index/components/video-group/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/video-group/index.wxml'] = $gwx11_XC_18( './pages/video_channel/index/components/video-group/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/video-group/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/video-group/index.js";define("pages/video_channel/index/components/video-group/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(o[n]=e[n]);return o.default=e,o}(require("../../../../../common/toast/toast")),n=require("../../../common/log"),t={data:{groupDefaultIcon:require("../../../common/constants").GROUP_DEFAULT_ICON},created:function(){},ready:function(){var e=this.properties.groupInfo;n.ZwReport.exposure({eid:"W_jdgwxcx_video_GroupchatExpo",page_no:"3600",eparam:{contentid:e.channelId}})},detached:function(){},computed:{},properties:{groupInfo:{type:Object,value:{}}},methods:{handleClick:function(e){var t=e.currentTarget.dataset.groupinfo;console.log("--groupInfo---",t),n.ZwReport.click({eid:"W_jdgwxcx_video_Groupchat",eparam:{contentid:t.channelId}}),t.qrcode?this.$goto("/pages/video_channel/join-group/index",{groupData:t}):o.show({page:this.page,icon:"none",content:"啊哦，该主播的粉丝群暂未营业，敬请期待~"})}}};new e.JDComponent(t);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/video-group/index.js'});require("pages/video_channel/index/components/video-group/index.js");$gwx11_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_19 || [];
function gz$gwx11_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([a,[3,'padding-top: '],[[7],[3,'statusBarHeight']],[3,'px; background-image: url('],[[2,'?:'],[[2,'&&'],[[7],[3,'skinConfig']],[[6],[[7],[3,'skinConfig']],[3,'headImg']]],[[6],[[7],[3,'skinConfig']],[3,'headImg']],[1,'https://img14.360buyimg.com/imagetools/jfs/t1/208406/21/790/76809/61430bc6E216a0f9a/82dd19688e6d8ca7.png']],[3,')']])
Z([[7],[3,'customNavbarData']])
Z([[2,'&&'],[[6],[[7],[3,'skinConfig']],[3,'hbSwitch']],[[6],[[7],[3,'interactTaskInfo']],[3,'visible']]])
Z([3,'page-content'])
Z([[6],[[7],[3,'liveInfo']],[3,'majorLive']])
Z(z[5])
Z([3,'live-wrap'])
Z([[6],[[7],[3,'liveInfo']],[3,'liveList']])
Z([3,'channelId'])
Z([[7],[3,'item']])
Z([[7],[3,'singleShortVideo']])
Z([[7],[3,'dongGuideDialogShow']])
Z([1,false])
Z([1,true])
Z(z[11])
Z([[6],[[7],[3,'bookInfo']],[3,'majorBook']])
Z([3,'getCacheVideoData'])
Z(z[16])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'bookInfo']],[3,'majorBook']],[[6],[[7],[3,'bookInfo']],[3,'bookList']]],[[2,'!='],[[6],[[6],[[7],[3,'bookInfo']],[3,'bookList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'bookInfo']],[3,'bookList']])
Z(z[9])
Z([[2,'==='],[[6],[[6],[[7],[3,'bookInfo']],[3,'bookList']],[3,'length']],[1,1]])
Z(z[17])
Z(z[10])
Z(z[14])
Z([[2,'==='],[[6],[[6],[[7],[3,'bookInfo']],[3,'bookList']],[3,'length']],[1,2]])
Z(z[17])
Z(z[10])
Z(z[13])
Z(z[13])
Z([[2,'>'],[[6],[[6],[[7],[3,'bookInfo']],[3,'bookList']],[3,'length']],[1,2]])
Z(z[17])
Z(z[10])
Z(z[14])
Z(z[13])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'noVideoData']]],[[7],[3,'videoGroupData']]],[[2,'!='],[[6],[[7],[3,'videoGroupData']],[3,'length']],[1,0]]])
Z([[7],[3,'videoGroupData']])
Z([3,'qrcode'])
Z(z[10])
Z([3,'anchor-container'])
Z([[2,'&&'],[[7],[3,'feedsData']],[[2,'!='],[[6],[[7],[3,'feedsData']],[3,'length']],[1,0]]])
Z([[7],[3,'feedsData']])
Z([3,'image'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,0]])
Z(z[10])
Z(z[12])
Z(z[10])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'pageStatus']],[1,1]],[[7],[3,'noVideoData']]],[[7],[3,'feedsData']]],[[2,'==='],[[6],[[7],[3,'feedsData']],[3,'length']],[1,0]]],[[7],[3,'videoGroupData']]],[[2,'==='],[[6],[[7],[3,'videoGroupData']],[3,'length']],[1,0]]])
Z([3,'setDongHide'])
Z(z[12])
Z(z[49])
Z(z[17])
Z([[7],[3,'subsGuider']])
Z([3,'onCloseGuide'])
Z([[6],[[7],[3,'popData']],[3,'taskStatus']])
Z([[6],[[7],[3,'popData']],[3,'activityInfo']])
Z([3,'onLogined'])
Z([3,'showImgUpload'])
Z([[7],[3,'assistLiveInfo']])
Z(z[55])
Z([3,'true'])
Z([[6],[[7],[3,'popData']],[3,'showUpload']])
Z([[6],[[7],[3,'popData']],[3,'activityId']])
Z([3,'onUploadRes'])
Z([[6],[[6],[[7],[3,'popData']],[3,'activityInfo']],[3,'endTime']])
Z([[6],[[7],[3,'assistLiveInfo']],[3,'videoId']])
Z([3,'onCloseReward'])
Z([3,'width: 100%;'])
Z([[6],[[7],[3,'popData']],[3,'rewardStatus']])
Z(z[56])
Z(z[63])
Z([[6],[[7],[3,'popData']],[3,'drawType']])
Z([[6],[[7],[3,'popData']],[3,'inviteLevel']])
Z(z[59])
Z(z[69])
Z([[6],[[7],[3,'floating']],[3,'type']])
Z([3,'onFloatingTap'])
Z([[6],[[7],[3,'floating']],[3,'logo']])
Z([[6],[[7],[3,'floating']],[3,'noClose']])
Z([3,'pos-floating'])
Z([3,'onCloseInvite'])
Z(z[68])
Z([[6],[[7],[3,'popData']],[3,'inviteStatus']])
Z(z[63])
Z([3,'inviteBtnTap'])
Z([[6],[[7],[3,'popData']],[3,'inviteInfo']])
Z(z[83])
Z([[6],[[7],[3,'popData']],[3,'ruleUrl']])
Z(z[66])
Z([3,'onCloseAssist'])
Z([[6],[[7],[3,'assistInfo']],[3,'type']])
Z(z[63])
Z([3,'onAssistTap'])
Z([[7],[3,'assistInfo']])
Z(z[59])
Z([3,'onCloseInteractTask'])
Z([[6],[[7],[3,'popData']],[3,'interactTaskStatus']])
Z([3,'onCloseSignResult'])
Z([[6],[[7],[3,'dialog']],[3,'signDialogShow']])
Z(z[99])
Z(z[98])
Z([3,'signDialog'])
Z([3,'video'])
Z([[6],[[7],[3,'dialog']],[3,'signData']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_19=true;
var x=['./pages/video_channel/index/index.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_19_1()
var aHE=e_[x[0]].i
_ai(aHE,x[1],e_,x[0],1,1)
_ai(aHE,x[2],e_,x[0],2,2)
var eJE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xME=_n('nav-bar')
_rz(z,xME,'navBarData',2,e,s,gg)
_(eJE,xME)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,3,e,s,gg)){bKE.wxVkey=1
}
var oNE=_n('view')
_rz(z,oNE,'class',4,e,s,gg)
var fOE=_v()
_(oNE,fOE)
if(_oz(z,5,e,s,gg)){fOE.wxVkey=1
var oRE=_n('major-live-video')
_rz(z,oRE,'liveInfo',6,e,s,gg)
_(fOE,oRE)
}
var cSE=_n('view')
_rz(z,cSE,'class',7,e,s,gg)
var lUE=_v()
_(cSE,lUE)
var aVE=function(eXE,tWE,bYE,gg){
var x1E=_n('living-video')
_rz(z,x1E,'liveInfo',10,eXE,tWE,gg)
_(bYE,x1E)
return bYE
}
lUE.wxXCkey=4
_2z(z,8,aVE,e,s,gg,lUE,'item','index','channelId')
var oTE=_v()
_(cSE,oTE)
if(_oz(z,11,e,s,gg)){oTE.wxVkey=1
var o2E=_mz(z,'small-video',['dongGuideDialogShow',12,'isCommon',1,'isLiveCover',2,'smallVideoInfo',3],[],e,s,gg)
_(oTE,o2E)
}
oTE.wxXCkey=1
oTE.wxXCkey=3
_(oNE,cSE)
var cPE=_v()
_(oNE,cPE)
if(_oz(z,16,e,s,gg)){cPE.wxVkey=1
var f3E=_mz(z,'major-book-video',['bindrefreshbook',17,'bookInfo',1],[],e,s,gg)
_(cPE,f3E)
}
var hQE=_v()
_(oNE,hQE)
if(_oz(z,19,e,s,gg)){hQE.wxVkey=1
}
var c4E=_v()
_(oNE,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_n('view')
var tAF=_v()
_(a0E,tAF)
if(_oz(z,22,c7E,o6E,gg)){tAF.wxVkey=1
var oDF=_mz(z,'book-video',['bindrefreshbook',23,'bookInfo',1,'isSingle',2],[],c7E,o6E,gg)
_(tAF,oDF)
}
var eBF=_v()
_(a0E,eBF)
if(_oz(z,26,c7E,o6E,gg)){eBF.wxVkey=1
var xEF=_mz(z,'book-video',['bindrefreshbook',27,'bookInfo',1,'isCommon',2,'isSingle',3],[],c7E,o6E,gg)
_(eBF,xEF)
}
var bCF=_v()
_(a0E,bCF)
if(_oz(z,31,c7E,o6E,gg)){bCF.wxVkey=1
var oFF=_mz(z,'book-video',['bindrefreshbook',32,'bookInfo',1,'isCommon',2,'isSingle',3],[],c7E,o6E,gg)
_(bCF,oFF)
}
tAF.wxXCkey=1
tAF.wxXCkey=3
eBF.wxXCkey=1
eBF.wxXCkey=3
bCF.wxXCkey=1
bCF.wxXCkey=3
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=4
_2z(z,20,h5E,e,s,gg,c4E,'item','index','channelId')
var fGF=_n('view')
var cHF=_v()
_(fGF,cHF)
if(_oz(z,36,e,s,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(fGF,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_n('video-group')
_rz(z,tOF,'groupInfo',39,oLF,cKF,gg)
_(lMF,tOF)
return lMF
}
hIF.wxXCkey=4
_2z(z,37,oJF,e,s,gg,hIF,'item','index','qrcode')
cHF.wxXCkey=1
_(oNE,fGF)
var ePF=_n('view')
_rz(z,ePF,'class',40,e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,41,e,s,gg)){bQF.wxVkey=1
}
var oRF=_v()
_(ePF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_n('view')
var cYF=_v()
_(oXF,cYF)
if(_oz(z,44,fUF,oTF,gg)){cYF.wxVkey=1
var oZF=_n('feeds')
_rz(z,oZF,'skuInfo',45,fUF,oTF,gg)
_(cYF,oZF)
}
else{cYF.wxVkey=2
var l1F=_mz(z,'small-video',['dongGuideDialogShow',46,'smallVideoInfo',1],[],fUF,oTF,gg)
_(cYF,l1F)
}
cYF.wxXCkey=1
cYF.wxXCkey=3
cYF.wxXCkey=3
_(cVF,oXF)
return cVF
}
oRF.wxXCkey=4
_2z(z,42,xSF,e,s,gg,oRF,'item','index','image')
bQF.wxXCkey=1
_(oNE,ePF)
fOE.wxXCkey=1
fOE.wxXCkey=3
cPE.wxXCkey=1
cPE.wxXCkey=3
hQE.wxXCkey=1
_(eJE,oNE)
var oLE=_v()
_(eJE,oLE)
if(_oz(z,48,e,s,gg)){oLE.wxVkey=1
}
bKE.wxXCkey=1
oLE.wxXCkey=1
_(r,eJE)
var a2F=_mz(z,'popup',['bindclose',49,'show',1],[],e,s,gg)
var t3F=_mz(z,'dialog-dong-dong',['bind:close',51,'bind:refreshpagedata',1],[],e,s,gg)
_(a2F,t3F)
_(r,a2F)
var e4F=_n('subscribe-guider')
_rz(z,e4F,'props',53,e,s,gg)
_(r,e4F)
var b5F=_mz(z,'popup',['bindclose',54,'show',1],[],e,s,gg)
var o6F=_mz(z,'follow-guide',['activityData',56,'bindlogined',1,'bindshowimgupload',2,'liveInfo',3,'taskStatus',4],[],e,s,gg)
_(b5F,o6F)
_(r,b5F)
var x7F=_mz(z,'popup',['noClose',61,'show',1],[],e,s,gg)
var o8F=_mz(z,'upload-img',['actId',63,'binduploadstatus',1,'endTime',2,'videoId',3],[],e,s,gg)
_(x7F,o8F)
_(r,x7F)
var f9F=_mz(z,'popup',['bindclose',67,'contentStyle',1,'show',2],[],e,s,gg)
var c0F=_mz(z,'my-reward',['activityData',70,'activityId',1,'drawType',2,'inviteLevel',3,'liveInfo',4,'rewardStatus',5],[],e,s,gg)
_(f9F,c0F)
_(r,f9F)
var tIE=_v()
_(r,tIE)
if(_oz(z,76,e,s,gg)){tIE.wxVkey=1
var hAG=_mz(z,'floating',['bindclick',77,'logo',1,'noClose',2,'posf',3],[],e,s,gg)
_(tIE,hAG)
}
var oBG=_mz(z,'popup',['bindclose',81,'contentStyle',1,'show',2],[],e,s,gg)
var cCG=_mz(z,'invite-friend',['activityId',84,'bindtapstatus',1,'inviteInfo',2,'inviteStatus',3,'ruleUrl',4,'videoId',5],[],e,s,gg)
_(oBG,cCG)
_(r,oBG)
var oDG=_mz(z,'popup',['bindclose',90,'show',1],[],e,s,gg)
var lEG=_mz(z,'help-error-cases',['activityId',92,'bindonassisttap',1,'errorInfo',2,'liveInfo',3],[],e,s,gg)
_(oDG,lEG)
_(r,oDG)
var aFG=_mz(z,'interact-task',['bindclose',96,'show',1],[],e,s,gg)
_(r,aFG)
var tGG=_mz(z,'popup',['bindclose',98,'show',1],[],e,s,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,100,e,s,gg)){eHG.wxVkey=1
var bIG=_mz(z,'sign-dialog',['bindclose',101,'id',1,'pageId',2,'signData',3],[],e,s,gg)
_(eHG,bIG)
}
eHG.wxXCkey=1
eHG.wxXCkey=3
_(r,tGG)
var oJG=_v()
_(r,oJG)
var xKG=_oz(z,106,e,s,gg)
var oLG=_gd(x[0],xKG,e_,d_)
if(oLG){
var fMG=_1z(z,105,e,s,gg) || {}
var cur_globalf=gg.f
oJG.wxXCkey=3
oLG(fMG,fMG,oJG,gg)
gg.f=cur_globalf
}
else _w(xKG,x[0],91,14)
var cNG=_v()
_(r,cNG)
var hOG=_oz(z,108,e,s,gg)
var oPG=_gd(x[0],hOG,e_,d_)
if(oPG){
var cQG=_1z(z,107,e,s,gg) || {}
var cur_globalf=gg.f
cNG.wxXCkey=3
oPG(cQG,cQG,cNG,gg)
gg.f=cur_globalf
}
else _w(hOG,x[0],92,14)
tIE.wxXCkey=1
tIE.wxXCkey=3
aHE.pop()
aHE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/index.wxml'] = [$gwx11_XC_19, './pages/video_channel/index/index.wxml'];else __wxAppCode__['pages/video_channel/index/index.wxml'] = $gwx11_XC_19( './pages/video_channel/index/index.wxml' );
	;__wxRoute = "pages/video_channel/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/index.js";define("pages/video_channel/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}function e(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}function i(t){return function(){var e=t.apply(this,arguments);return new Promise(function(t,i){function a(o,n){try{var s=e[o](n),r=s.value}catch(t){return void i(t)}if(!s.done)return Promise.resolve(r).then(function(t){a("next",t)},function(t){a("throw",t)});t(r)}return a("next")})}}var a=function(){function t(t,e){var i=[],a=!0,o=!1,n=void 0;try{for(var s,r=t[Symbol.iterator]();!(a=(s=r.next()).done)&&(i.push(s.value),!e||i.length!==e);a=!0);}catch(t){o=!0,n=t}finally{try{!a&&r.return&&r.return()}finally{if(o)throw n}}return i}return function(e,i){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),o=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},s=require("../../../bases/page.js"),r=t(require("../../../common/toast/toast")),c=require("../../../common/utils"),d=function(t){return t&&t.__esModule?t:{default:t}}(require("../api/index")),p=require("../common/common.js"),v=require("../common/constants"),l=require("../common/utils"),u=require("../common/object"),f=require("../common/log"),h=t(require("../../../common/login/login")),g=require("../../../common/fe_report/usability"),I=t(require("../common/dialog")),y=require("../common/runtime"),T=getApp().systemInfo.SDKVersion,_=[],D=0,S={el:"#app",store:{shareInfo:{title:"",path:"",imageUrl:""},code:0,activityId:"",inviteId:""},data:{ptag:"139375.9.1",dongGuideDialogShow:!1,statusBarHeight:0,headHeight:0,liveInfo:{},bookInfo:{},singleShortVideo:null,videoGroupData:[],feedsData:[],noVideoData:!0,pageStatus:0,customNavbarData:{capsuleType:"return",backgroundOpacity:"0",mainContentOpacity:"0",navigationBarTextStyle:"#fff"},assistInfo:{videoId:"",nickName:"",headPicUrl:"",type:0,icon:v.GUEST_IMG.IMG_HAPPY_JOY,tipText:v.GUEST_TEXT.DIANDIAN,btnText:v.GUEST_BTN.WANT_WELFARE},popData:{inviteLevel:"",activityId:"",videoId:"",drawType:-1,rewardStatus:0,showUpload:!1,activityInfo:{},taskStatus:0,inviteInfo:{},inviteStatus:0,isGuestStatus:!1,interactTaskStatus:!1},floating:{activityId:"",type:0,logo:"",noClose:!0},assistLiveInfo:{},interactTaskInfo:{errType:"",visible:!1,title:"拆红包"},skinConfig:{}},onLoad:function(t){var e=this;if(D=0,_=[],this.cancelUnifyReport=!0,this.activity_name=t.activity_name,f.ZwReport.setSource({activity_name:t.activity_name||"current",path:t.path||"00"}),(0,c.compareVersion)(T,"2.15.0")<0)wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。",showCancel:!1,confirmText:"我知道了",success:function(i){i.confirm?e.$goto("/pages/index/index",t,"redirectTo"):i.cancel&&console.log("用户点击取消")}});else try{this.getSkinConfig(),this.preloadAssets(),this.getCustomHeader(),this.getPageData()}catch(t){(0,g.umpBiz)({bizid:1489,operation:30,result:999,message:"视频号渠道页全局catch："+(0,u.convertToString)({error:t})})}},created:function(){this.doAssitTask=(0,c.throttle)(this.doAssitTask,2e3),this.inviteInitBasic=(0,c.debounce)(this.inviteInitBasic,500)},onShow:function(){f.ZwReport.pv({pageId:"W_jdgwxcx_video",pparam:{type:this.pageParams?this.pageParams.sphsource:"-100",agid:this.pageParams?this.pageParams.alertAdverId:"-100",actid:this.pageParams?this.pageParams.actid:"-100"}}),this.getInteractTask();var t=this.getStore(),e=t.code,i=void 0===e?0:e,a=t.activityId,o=void 0===a?"":a;201==i?(this.setStore({code:0}),this.setData({"popData.taskStatus":0}),this.fetchActivityInfo(o)):202==i&&(this.setStore({code:0}),this.setData({"assistInfo.type":0}),this.fetchAssitInfo())},setStore:function(t){var e=this.store||{};this.store=Object.assign({},e,t)},getStore:function(t){var e=this.store||{};return t?e[t]:e},getSkinConfig:function(){var t=this;try{d.default.getSkinConfig({source:this.activity_name}).then(function(e){e&&0==e.code&&0==e.subCode?(t.setData({skinConfig:e.data}),e.data&&e.data.hbSwitch?t.dealHbActivitySwitch(!0):t.dealHbActivitySwitch(!1)):t.dealHbActivitySwitch(!0)})}catch(t){this.dealHbActivitySwitch(!0)}},dealHbActivitySwitch:function(t){this.initDialogPriorityList(t),this.openDialogByPriority(),t&&this.fetchFloatingInfo()},initDialogPriorityList:function(t){var e=this.pageParams,i=e.actid,a=void 0===i?"":i;e.alertAdverId&&_.push("dongdongDialog"),a&&_.push("initInviteFans"),t&&_.push("autoSign")},openDialogByPriority:function(){console.log("---弹框优先级-当前弹框--",_);var t=this.pageParams,e=t.actid,i=void 0===e?"":e,a=t.ticket,o=void 0===a?"":a,n=t.alertAdverId,s=i,r=decodeURIComponent(o),c=_[D];switch(console.log("----",c),this.setStore({inviteId:r,activityId:s}),c){case"dongdongDialog":this.setDongShow(n);break;case"initInviteFans":this.initInviteFans(s,r);break;case"autoSign":this.autoSign()}D+=1},initInviteFans:function(t,e){t&&e?this.fetchAssitInfo(t,e):t&&this.fetchActivityInfo(t)},onShareAppMessage:function(t){var e=this.getStore("shareInfo");if(e.title&&"button"==t.from)return e},clickLogReport:function(t,e,i,a,o){var n=this.getStore("activityId"),s=(this.data.assistLiveInfo||{}).videoId,r=void 0===s?"":s,c={activityid:n||"",contentid:o||r||""};e&&(c.type=e),i&&(c.source=i),f.ZwReport.click({eid:t,event:a,eparam:c})},inviteBtnTap:function(t){var e=(t.detail||{}).status,i=void 0===e?0:e,a=this.getStore("activityId");if(1==i){var o=this.data.popData||{},n=o.FloatingClick,s=void 0===n?0:n,r=o.inviteInfo,c=void 0===r?{}:r,d=c.rewardInfo&&c.rewardInfo.rewardType||"";this.clickLogReport("W_jdgwxcx_videofans_lottery",d,1==s?3:2,t),this.setData({"popData.drawType":2,"popData.inviteStatus":0,"popData.activityId":a,"popData.rewardStatus":1==s?8:9})}else 2==i&&(this.clickLogReport("W_jdgwxcx_videofans_myPrizes",null,2,t),this.setData({"popData.drawType":2,"popData.inviteStatus":0,"popData.rewardStatus":2,"popData.activityId":a}))},onLogined:function(t){var e=(t.detail||{}).code;if(201==(void 0===e?0:e))this.setStore({code:201});else{this.setStore({code:0}),this.setData({"popData.taskStatus":0});var i=this.getStore("activityId");this.fetchActivityInfo(i)}},inviteInitBasic:function(){var t=this.data.floating||{},e=t.activityId,i=void 0===e?"":e,a=t.type,o=void 0===a?0:a,n=t.videoId,s=void 0===n?"":n;this.fetchActivityInfo(i,!0,o);var r=1==o||2==o||7==o;this.clickLogReport("W_jdgwxcx_videofans_floating",r?1:2,null,null,s)},onFloatingTap:function(t){this.inviteInitBasic()},getPageData:function(){var t=this;Promise.all([this.getCacheVideoData(),this.getVideoGroupData(),this.getFeedsData()]).then(function(){t.setData({pageStatus:1})}).catch(function(){this.setData({pageStatus:1})})},fetchFloatingInfo:function(){var t=this,e=this.data.floating,i=void 0===e?{}:e;d.default.getFloatingInfo({}).then(function(e){var a=i.type||0;if("object"===(void 0===e?"undefined":n(e))){var s=e||{},r=s.videoId,c=void 0===r?"":r,d=s.fansType,p=void 0===d?0:d,l=s.activityId,u=void 0===l?0:l,f=s.fissionStatus,h=void 0===f?0:f,g=s.followTaskStatus,I=void 0===g?0:g,y=s.fissionTaskStatus,T=void 0===y?0:y,_=0;0==p?_=1:1==p?_=2==I?1==h?[3,4,5,6][T]||0:[7,7,7,6][T]||0:[1,2][I]||0:1==h&&(_=[4,4,5,6][T]||0);var D=1==_||2==_||7==_;_&&a!=_&&t.exposureLogReport("W_jdgwxcx_videofans_floatingExpo",D?1:2,c),t.setStore({activityId:u}),t.setData({floating:o({},i,{type:_,videoId:c,activityId:u}),"popData.activityId":u,"floating.logo":D?v.FLOATING_ICON.FOLLOW:v.FLOATING_ICON.SHARE})}})},fetchActivityInfo:function(t,e,i){var s=this,r=this.data.popData,c=void 0===r?{}:r;t?(e&&this.setData({"popData.FloatingClick":e?1:0}),d.default.getFansActivityInfo({activityId:t}).then(function(r){if("object"===(void 0===r?"undefined":n(r))){var p=r.data,v=void 0===p?{}:p,l=r.subCode,u=void 0===l?0:l;Promise.all([d.default.getInviteInfo({activityId:t}),s.fetchLiveInfo(v.videoId)]).then(function(n){var r=a(n,2),d=r[0],p=r[1];s.handleShareInfo(t,d),s.setData({"popData.ruleUrl":v.activityRuleUrl,assistLiveInfo:p});var l=o({},v,{activityId:t}),f=(v||{}).fissionTaskStatus,h=void 0===f?0:f;1008==u?s.setData({popData:o({},c,{activityId:t,activityInfo:l,taskStatus:1,videoId:l.videoId})}):1==v.userType?v.rewarded?(s.setData({"popData.activityInfo":l,"popData.videoId":l.videoId}),1==h?s.handleInviteInfo(t,d,e):7==i?(s.showMsg("助力活动已结束"),s.setData({popData:o({},c,{activityId:t,activityInfo:l,drawType:1,taskStatus:0,inviteLevel:2,rewardStatus:e?6:4,videoId:l.videoId})})):6==i?(s.showMsg("助力活动已结束"),s.setData({popData:o({},c,{activityId:t,activityInfo:l,drawType:2,taskStatus:0,inviteLevel:2,rewardStatus:e?7:5,videoId:l.videoId})})):s.showMsg("助力活动已结束")):s.setData({popData:o({},c,{activityId:t,activityInfo:l,drawType:1,taskStatus:0,rewardStatus:1,videoId:l.videoId})}):v.rewarded?s.showMsg("活动参数异常，请稍后再试~"):s.setData({popData:o({},c,{activityId:t,activityInfo:l,taskStatus:2,videoId:l.videoId})})})}else s.setData({popData:o({},c,{activityId:t,taskStatus:0,activityInfo:{activityId:t}})}),s.showMsg(r)})):this.showMsg("活动参数异常，请稍后再试~~")},doAssitTask:function(){var t=this,e=this.getStore(),i=e.activityId,a=void 0===i?"":i,o=e.inviteId,n=void 0===o?"":o;d.default.doAssitTask({activityId:a,inviteId:n},!0).then(function(e){t.setData({"assistInfo.type":0}),"number"==typeof e?(t.showMsg("助力成功~"),t.fetchActivityInfo(a)):t.showMsg(e)})},exposureLogReport:function(t,e,i){var a=this.getStore().activityId,o=void 0===a?"":a,n=(this.data.assistLiveInfo||{}).videoId,s=void 0===n?"":n;f.ZwReport.exposure({eid:t,pageId:"W_jdgwxcx_video",eparam:{activityid:o||"",contentid:i||s||"",type:e}})},fetchAssitInfo:function(t,e){var i=this,a=this.getStore(),n=t||a.activityId||"",s=e||a.inviteId||"",r=function(t,e){i.exposureLogReport("W_jdgwxcx_videofans_helpExpo",t,e)};d.default.getAssitInfo({activityId:n,inviteId:s}).then(function(t){var e=t||{},a=e.code,c=void 0===a?1:a,p=e.subCode,l=void 0===p?1:p,f=e.message,h=void 0===f?"":f,I=e.data,y=void 0===I?{}:I;if(0==c)if((0,g.umpBiz)({bizid:1489,operation:24,result:200,message:"GetAssitInfoData："+(0,u.convertToString)({activityId:n,inviteId:s,code:c,data:y,subCode:l,message:h})}),1==y.fissionTaskStatus)if((0,u.isObjectNotNull)(y))if(0==l)r(7,y.videoId),i.setData({assistInfo:o({},y,{type:5,expoType:7,icon:v.GUEST_IMG.IMG_HAPPY_JOY,tipText:v.GUEST_TEXT.DIANDIAN,btnText:v.GUEST_BTN.TO_ASSIST})});else if(1008==l)r(1,y.videoId),i.setData({assistInfo:o({},y,{type:1,expoType:1,icon:v.GUEST_IMG.IMG_HAPPY_JOY,tipText:v.GUEST_TEXT.DIANDIAN,btnText:v.GUEST_BTN.LOGIN_TO_ASSIST})});else if(1015==l)r(2,y.videoId),i.fetchLiveInfo(y.videoId).then(function(e){i.setData({assistLiveInfo:e,assistInfo:o({},y,{type:2,expoType:2,icon:v.GUEST_IMG.IMG_HAN_JOY,tipText:v.GUEST_TEXT.BLACK_USER,btnText:t.isLiveClose?v.GUEST_BTN.GO_CHANNEL:v.GUEST_BTN.GO_LIVE})})});else if(1016==l){var T=(y||{}).fissionTaskStatus;1==(void 0===T?0:T)?d.default.getInviteInfo({activityId:n}).then(function(t){var e=i.handleShareInfo(n,t);r(3,y.videoId),i.setData({assistInfo:o({},y,{type:3,expoType:3,icon:v.GUEST_IMG.IMG_HAN_JOY,tipText:v.GUEST_TEXT.ASSIST_MYSELF,btnText:1==e.isFinished?"分享给好友来玩":"分享再领福利"})})}):i.fetchLiveInfo(y.videoId).then(function(e){r(8,y.videoId),i.setData({assistLiveInfo:e,assistInfo:o({},y,{type:2,expoType:8,icon:v.GUEST_IMG.IMG_HAN_JOY,tipText:v.GUEST_TEXT.ASSIST_MYSELF,btnText:t.isLiveClose?v.GUEST_BTN.GO_CHANNEL:v.GUEST_BTN.GO_LIVE})})})}else 1017==l?(r(4,y.videoId),i.setData({assistInfo:o({},y,{type:4,expoType:4,tipText:h,icon:v.GUEST_IMG.IMG_UNHAPPY_JOY,btnText:v.GUEST_BTN.WANT_WELFARE})})):1018==l?(r(5,y.videoId),i.setData({assistInfo:o({},y,{type:4,expoType:5,icon:v.GUEST_IMG.IMG_UNHAPPY_JOY,tipText:v.GUEST_TEXT.ASSIST_AGAIN,btnText:v.GUEST_BTN.WANT_WELFARE})})):1019==l?(r(6,y.videoId),i.setData({assistInfo:o({},y,{type:4,expoType:6,icon:v.GUEST_IMG.IMG_UNHAPPY_JOY,tipText:v.GUEST_TEXT.NOT_NEED,btnText:v.GUEST_BTN.WANT_WELFARE})})):i.showMsg(h||"网络拥挤，请稍后再试~");else i.showMsg(h||"助力活动太火爆啦，请稍后再试!!");else i.fetchActivityInfo(n);else(0,g.umpBiz)({bizid:1489,operation:24,result:500,message:"GetAssitInfoError："+(0,u.convertToString)({activityId:n,inviteId:s,code:c,subCode:l,message:h})}),i.showMsg("助力活动太火爆啦，请稍后再试")}).catch(function(t){(0,g.umpBiz)({bizid:1489,operation:24,result:404,message:"GetAssitInfoError："+(0,u.convertToString)({activityId:n,inviteId:s,error:(0,u.getCodeAndMessage)(t)})}),i.showMsg("助力活动太火爆啦，请稍后再试~")})},handleShareInfo:function(t,e){var i={activityId:t,title:"京东视频号直播",isFinished:1,path:"pages/video_channel/index/index?actid="+t};if("object"===(void 0===e?"undefined":n(e))){var a="pages/video_channel/index/index?actid="+t;e.completionFlag||(a+="&ticket="+encodeURIComponent(e.inviteId));var o={activityId:t,path:a,title:e.shareDesc||"",imageUrl:e.sharePic||"",inviteId:e.inviteId||"",isFinished:e.completionFlag?1:0};return this.setStore({shareInfo:o}),o}return this.setStore({shareInfo:i}),i},handleInviteInfo:function(t,e,i){if("object"===(void 0===e?"undefined":n(e))){var a=e||{},o=a.completionFlag,s=void 0!==o&&o,r=a.lotteryFlag,c=void 0===r?0:r,d=a.rewardInfo,p=void 0===d?{}:d,v=(this.data.assistLiveInfo||{}).videoId,l=void 0===v?"":v,u={type:p.rewardType||"",activityid:t||"",contentid:l||""};s&&1==c?(i&&f.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_helpRemindExpo",eparam:u}),this.setData({"popData.drawType":2,"popData.inviteStatus":2,"popData.inviteInfo":e})):s&&2==c?this.setData({"popData.drawType":2,"popData.inviteLevel":2,"popData.rewardStatus":i?5:7,"popData.activityId":t}):s||2!=c?(f.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_shareExpo",eparam:u}),this.setData({"popData.drawType":2,"popData.inviteStatus":1,"popData.inviteInfo":e})):this.showMsg("助力活动参数异常，请稍后再试~")}else this.showMsg(e)},showImgUpload:function(t){var e=this.getStore("activityId"),i=(this.data.assistLiveInfo||{}).videoId,a=void 0===i?"":i;f.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_uploadExpo",eparam:{contentid:a||"",activityid:e||""}}),this.setData({"popData.taskStatus":0,"popData.showUpload":!0,"popData.activityId":e})},onCloseGuide:function(){this.fetchFloatingInfo(),this.setData({"popData.taskStatus":0})},onCloseReward:function(){this.fetchFloatingInfo(),this.setData({"popData.rewardStatus":0,"popData.drawType":0})},onCloseInvite:function(){this.fetchFloatingInfo(),this.setData({"popData.inviteStatus":0})},onCloseAssist:function(){this.setData({"assistInfo.type":0})},onUploadRes:function(t){var e=this.getStore("activityId"),i=t.detail.status||0,a=this.data.popData.activityInfo.rewarded,o=void 0!==a&&a;0==i?this.setData({"popData.showUpload":!1}):1==i&&this.setData({"popData.drawType":1,"popData.showUpload":!1,"popData.inviteLevel":1,"popData.activityId":e,"popData.rewardStatus":o?2:1})},preloadAssets:function(){(0,l.loadImage)("https://img10.360buyimg.com/imagetools/jfs/t1/138211/4/23553/152895/61543321E7636a3c6/a0e44c2a0a604592.png",this)},setDongShow:function(){console.log("时间-alertAdverId:",(new Date).getTime());var t=!(!this.pageParams||!this.pageParams.alertAdverId)&&!!this.pageParams.alertAdverId;this.setData({dongGuideDialogShow:t})},getCustomHeader:function(){var t=wx.getSystemInfoSync().statusBarHeight,e=wx.getMenuButtonBoundingClientRect(),i=e.height+2*(e.top-t);this.setData({statusBarHeight:t,headHeight:i})},showMsg:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"none";r.show({icon:e,content:t,page:this})},showToast:function(t){return r.show(o({},t,{page:this}))},getCacheVideoData:function(){var t=this,e=(0,c.compareVersion)(T,"2.19.0")>0;return Promise.all([d.default.getLiveVideoList({source:this.activity_name}),d.default.getBookVideoList({source:this.activity_name})]).then(function(){var o=i(y.mark(function i(){var o,n,s,r,c,d,v,l,u,f,h,g,I=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return y.wrap(function(i){for(;;)switch(i.prev=i.next){case 0:if(console.log("接口获取到的数据-----",I),o=a(I,2),n=o[0],s=void 0===n?{}:n,r=o[1],c=void 0===r?{}:r,0!==s.code&&0!==c.code){i.next=23;break}return d=s.data||{},v=c.data||{},l={},console.log("直播数据-----",d),console.log("预约数据-----",v),i.next=10,(0,p.dealLivingData)(d,t.activity_name);case 10:if(u=i.sent,!e){i.next=15;break}return i.next=14,(0,p.dealBookData)(v,t.activity_name);case 14:l=i.sent;case 15:(f=u.liveList?u.liveList.length:0)%2==1&&t.setData({singleShortVideo:d.shortVideo}),console.log("直播楼层数据处理后-----",u),console.log("预约楼层数据处理后-----",l),h=!u.majorLive&&(!u.liveList||u.liveList&&0===u.liveList.length),g=!l.majorBook&&(l.bookList||l.bookList&&0===l.bookList.length),console.log("noVideoData-----"),t.setData({liveInfo:u,bookInfo:""+l=="{}"?null:l,noVideoData:h&&g});case 23:case"end":return i.stop()}},i,t)}));return function(){return o.apply(this,arguments)}}()).catch(function(t){console.log("e",t)})},getVideoGroupData:function(){var t=this;return new Promise(function(){var e=i(y.mark(function e(i,a){var o,n,s;return y.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,d.default.getGroupInfo({source:t.activity_name});case 3:o=e.sent,console.log("社群楼层数据",o),n=o.data,s=void 0===n?{}:n,o&&0===o.code&&o.data?t.setData({videoGroupData:s}):t.showToast({icon:"none",content:o.message}),i(),e.next=15;break;case 10:e.prev=10,e.t0=e.catch(0),t.showToast({icon:"none",content:e.t0.message}),console.log("e",e.t0),i();case 15:case"end":return e.stop()}},e,t,[[0,10]])}));return function(t,i){return e.apply(this,arguments)}}())},getFeedsData:function(){var t=this;return new Promise(function(){var a=i(y.mark(function i(a,o){var n,s,r,p,v;return y.wrap(function(i){for(;;)switch(i.prev=i.next){case 0:return n=(0,c.compareVersion)(T,"2.19.2")>=0,i.prev=1,i.next=4,d.default.getFeedsData({versionFlag:n,source:t.activity_name});case 4:s=i.sent,console.log("getGroupInfo-res",s),s&&0===s.code&&s.data?(r=s.data,p=void 0===r?[]:r,v=[].concat(e(p)),p.length<=1?v=[]:p.length%2==1&&(v=p.slice(0,-1)),t.setData({feedsData:v})):t.showToast({icon:"none",content:s.message}),a(),i.next=15;break;case 10:i.prev=10,i.t0=i.catch(1),t.showToast({icon:"none",content:i.t0.message}),console.log("e",i.t0),a();case 15:case"end":return i.stop()}},i,t,[[1,10]])}));return function(t,e){return a.apply(this,arguments)}}())},setDongHide:function(){console.log("弹框关闭-----"),this.setData({dongGuideDialogShow:!1}),this.openDialogByPriority()},fetchLiveInfo:function(t){var e=this.getStore(),i=e.feedId,a=void 0===i?"":i,o=e.nonceId,n=void 0===o?"":o,s=e.videoName,r=void 0===s?"":s,c=e.isLiveClose,d=void 0===c||c,v=e.videoId;return t==(void 0===v?"":v)&&a&&n?Promise.resolve({feedId:a,nonceId:n,videoId:t,videoName:r,isLiveClose:d}):(0,p.getLiveInfoById)(t)},onAssistTap:function(t){var e=this,i=t.detail.status||0;if(5==i)this.doAssitTask();else if(4==i){this.setData({"assistInfo.type":0});var a=this.getStore("activityId");this.fetchActivityInfo(a)}else 1==i&&h.getLoginPromise({mode:"forced",isNeedOfficialPin:!0,navigateType:"navigateTo",navBackType:"navigateBack",loginColor:{biz:"livemkt",dpin:0}}).then(function(){e.setData({"assistInfo.type":0}),e.fetchAssitInfo()}).catch(function(){e.setStore({code:202})})},getInteractTask:function(t){var e=this;d.default.getChannelQueryHb({}).then(function(i){var a=i.subCode,n=i.data;0===a?(e._logExpoEntry("none"),n.hb&&n.hb>=.5?e.setData({interactTaskInfo:{visible:!0,title:"¥"+n.hb+"红包",errType:"none"}}):e.setData({interactTaskInfo:{visible:!0,title:"拆红包",errType:"none"}})):1008===a?(e._logExpoEntry("noLogin"),e.setData({interactTaskInfo:{visible:!0,title:"拆红包",errType:"noLogin"}})):1015===a?(e._logExpoEntry("hasRisk"),e.setData({interactTaskInfo:{visible:!0,title:"拆红包",errType:"hasRisk"}})):-1===a?(e._logExpoEntry("otherErr"),e.setData({interactTaskInfo:{visible:!1,title:"拆红包",errType:"otherErr"}})):(e._logExpoEntry("otherErr"),e.setData({interactTaskInfo:{visible:!0,title:"拆红包",errType:"otherErr"}}));var s=e.data.popData;t&&(0===a?e.$goto("/pages/video_channel/interact-task/index"):(1008===a?e._logExpoPop("noLogin"):1015===a?e._logExpoPop("hasRisk"):e._logExpoPop("otherErr"),e.setData({popData:o({},s,{interactTaskStatus:!0})})))}).catch(function(t){e._logExpoEntry("requestErr"),e.setData({interactTaskInfo:{visible:!0,title:"拆红包",errType:"requestErr"}})})},onClickInteractTaskIn:function(){var t=this,e=this.data,i=e.interactTaskInfo,a=e.popData,n=i.errType;this._logClickEntry(n),"none"===n?this.$goto("/pages/video_channel/interact-task/index"):"noLogin"===n?h.login({mode:"forced",isNeedOfficialPin:!0,navBackType:"navigateTo",returnUrl:"/pages/video_channel/interact-task/index",loginColor:{biz:"livemkt",dpin:0}}).then(function(){t.getInteractTask(!0)}).catch(function(t){t.code,t.message,t.hasLoginProcess}):(this._logExpoPop(n),this.setData({popData:o({},a,{interactTaskStatus:!0})}))},onCloseInteractTask:function(t){var e=this.data,i=e.popData,a=e.interactTaskInfo.errType,n=t.detail.type;"button"===n&&this._logClickPopButton(a),"close"===n&&this._logClickPopClose(a),this.setData({popData:o({},i,{interactTaskStatus:!1})})},_logExpoEntry:function(t){var e="otherErr"===t||"requestErr"===t?1:0;f.ZwReport.exposure({eid:"W_jdgwxcx_video_MissonEntryExpo",pageId:"W_jdgwxcx_video",eparam:{tytag:e}})},_logExpoPop:function(t){var e="hasRisk"===t?1:0,i="otherErr"===t||"requestErr"===t?1:0;f.ZwReport.exposure({eid:"W_jdgwxcx_video_BlackPopButtonExpo",pageId:"W_jdgwxcx_video",eparam:{tytag:e,tytype:i}})},_logClickEntry:function(t){var e="noLogin"===t?1:0,i="hasRisk"===t?1:0,a="none"===t?0:1;f.ZwReport.click({eid:"W_jdgwxcx_video_MissonEntry",pageId:"W_jdgwxcx_video",eparam:{loginsatate:e,tytag:i,tytype:a}})},_logClickPopButton:function(t){var e="hasRisk"===t?1:0,i="otherErr"===t||"requestErr"===t?1:0;f.ZwReport.click({eid:"W_jdgwxcx_video_BlackPopButton",pageId:"W_jdgwxcx_video",eparam:{tytag:e,tytype:i}})},_logClickPopClose:function(t){f.ZwReport.click({eid:"W_jdgwxcx_video_BlackPopButtonClose",pageId:"W_jdgwxcx_video",eparam:{}})},autoSign:function(){var t=this;return i(y.mark(function e(){var i,a,o;return y.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("进行自动签到"),t.prev=1,t.next=4,d.default.autoSign();case 4:i=t.sent,console.log("自动签到的结果",i),i&&0===i.code&&i.data&&(a=i.data,o=void 0===a?{}:a,I.show({dialog:{signDialogShow:!0,signData:o}})),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(1),(0,g.umpBiz)({bizid:1489,operation:30,result:999,message:"视频号渠道页自动签到catch："+(0,u.convertToString)({e:t.t0})});case 12:case"end":return t.stop()}},e,t,[[1,9]])}))()},onCloseSignResult:function(){try{var t=this.selectComponent("#signDialog");t&&t.handleNextDayClick()}catch(t){(0,g.umpBiz)({bizid:1489,operation:30,result:998,message:"视频号渠道页自动签到弹框关闭catch："+(0,u.convertToString)({e:t})})}}};new s.JDPage(S);
},{isPage:true,isComponent:true,currentFile:'pages/video_channel/index/index.js'});require("pages/video_channel/index/index.js");$gwx11_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_20 || [];
function gz$gwx11_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_20=true;
var x=['./pages/video_channel/interact-task/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_20_1()
var lSG=_v()
_(r,lSG)
if(_oz(z,0,e,s,gg)){lSG.wxVkey=1
var aTG=_n('slot')
_(lSG,aTG)
}
lSG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/common/toast/toast.wxml'] = [$gwx11_XC_20, './pages/video_channel/interact-task/common/toast/toast.wxml'];else __wxAppCode__['pages/video_channel/interact-task/common/toast/toast.wxml'] = $gwx11_XC_20( './pages/video_channel/interact-task/common/toast/toast.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/common/toast/toast";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/common/toast/toast.js";define("pages/video_channel/interact-task/common/toast/toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=null;new(require("../../../../../bases/component.js").JDComponent)({properties:{visible:{type:Boolean,value:!1}},behaviors:[],data:{},observers:{visible:function(t){var i=this;t&&(e=this.$setTimeout(function(){i.setData({visible:!1})},1500))}},created:function(){},attached:function(){},ready:function(){var t=this;e=this.$setTimeout(function(){t.setData({visible:!1})},1500)},pageLifetimes:{},moved:function(){},detached:function(){this.$clearTimeout(e)},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/common/toast/toast.js'});require("pages/video_channel/interact-task/common/toast/toast.js");$gwx11_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_21 || [];
function gz$gwx11_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exchange-center-wrap'])
Z([[2,'&&'],[[7],[3,'redPacketList']],[[2,'!='],[[6],[[7],[3,'redPacketList']],[3,'length']],[1,0]]])
Z([[7],[3,'redPacketList']])
Z([3,'encryptAssignmentId'])
Z([[7],[3,'item']])
Z([3,'getRedPacketList'])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_21=true;
var x=['./pages/video_channel/interact-task/components/exchange-center/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_21_1()
var eVG=_n('view')
_rz(z,eVG,'class',0,e,s,gg)
var bWG=_v()
_(eVG,bWG)
if(_oz(z,1,e,s,gg)){bWG.wxVkey=1
var oXG=_v()
_(bWG,oXG)
var xYG=function(f1G,oZG,c2G,gg){
var o4G=_v()
_(c2G,o4G)
if(_oz(z,4,f1G,oZG,gg)){o4G.wxVkey=1
var c5G=_mz(z,'exchange-item',['bindrefresh',5,'redPacketInfo',1],[],f1G,oZG,gg)
_(o4G,c5G)
}
o4G.wxXCkey=1
o4G.wxXCkey=3
return c2G
}
oXG.wxXCkey=4
_2z(z,2,xYG,e,s,gg,oXG,'item','index','encryptAssignmentId')
}
else{bWG.wxVkey=2
}
bWG.wxXCkey=1
bWG.wxXCkey=3
_(r,eVG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-center/index.wxml'] = [$gwx11_XC_21, './pages/video_channel/interact-task/components/exchange-center/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-center/index.wxml'] = $gwx11_XC_21( './pages/video_channel/interact-task/components/exchange-center/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/exchange-center/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/exchange-center/index.js";define("pages/video_channel/interact-task/components/exchange-center/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,n){function r(o,i){try{var c=t[o](i),a=c.value}catch(e){return void n(e)}if(!c.done)return Promise.resolve(a).then(function(e){r("next",e)},function(e){r("throw",e)});e(a)}return r("next")})}}var t=require("../../../../../bases/component.js"),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),r=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../../../../common/toast/toast")),o=require("../../../common/runtime");new t.JDComponent({properties:{},behaviors:[],data:{redPacketList:[]},observers:{},attached:function(){},ready:function(){this.getRedPacketList()},moved:function(){},detached:function(){},methods:{getRedPacketList:function(){var t=this;return e(o.mark(function e(){var i,c,a;return o.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,n.default.getRedPacketList();case 3:i=e.sent,console.log("-----兑换中心----",i),c=i.data,a=void 0===c?{}:c,i&&0===i.code&&0===i.subCode&&i.data?t.setData({redPacketList:a}):(t.triggerEvent("close"),r.show({icon:"none ",content:"兑换中心升级中，稍后再来试试~"})),e.next=13;break;case 9:e.prev=9,e.t0=e.catch(0),t.triggerEvent("close"),r.show({icon:"none ",content:"兑换中心升级中，稍后再来试试~"});case 13:case"end":return e.stop()}},e,t,[[0,9]])}))()},handleClose:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/exchange-center/index.js'});require("pages/video_channel/interact-task/components/exchange-center/index.js");$gwx11_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_22 || [];
function gz$gwx11_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'historyInfo']],[3,'endTime']])
Z([[7],[3,'exchangeSuccessShow']])
Z(z[1])
Z([3,'onCloseExchangeSuccess'])
Z([[7],[3,'redPacketInfo']])
Z([[7],[3,'exchangefailShow']])
Z(z[5])
Z([3,'onCloseExchangefail'])
Z([[7],[3,'failInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_22=true;
var x=['./pages/video_channel/interact-task/components/exchange-history-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_22_1()
var l7G=_v()
_(r,l7G)
if(_oz(z,0,e,s,gg)){l7G.wxVkey=1
}
var a8G=_n('popup')
_rz(z,a8G,'show',1,e,s,gg)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,2,e,s,gg)){t9G.wxVkey=1
var e0G=_mz(z,'exchange-success',['bindclose',3,'redInfo',1],[],e,s,gg)
_(t9G,e0G)
}
t9G.wxXCkey=1
t9G.wxXCkey=3
_(r,a8G)
var bAH=_n('popup')
_rz(z,bAH,'show',5,e,s,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,6,e,s,gg)){oBH.wxVkey=1
var xCH=_mz(z,'fail-common',['bindclose',7,'failInfo',1],[],e,s,gg)
_(oBH,xCH)
}
oBH.wxXCkey=1
oBH.wxXCkey=3
_(r,bAH)
l7G.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-history-item/index.wxml'] = [$gwx11_XC_22, './pages/video_channel/interact-task/components/exchange-history-item/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-history-item/index.wxml'] = $gwx11_XC_22( './pages/video_channel/interact-task/components/exchange-history-item/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/exchange-history-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/exchange-history-item/index.js";define("pages/video_channel/interact-task/components/exchange-history-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=(require("../../../common/log"),function(e){e&&e.__esModule}(require("../../../api/index")),function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);o.default=e}(require("../../../../../common/toast/toast")),require("../../../common/runtime"),{data:{},created:function(){},ready:function(){},detached:function(){},computed:{},properties:{historyInfo:{type:Object,value:{}}},methods:{}});new e.JDComponent(o);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/exchange-history-item/index.js'});require("pages/video_channel/interact-task/components/exchange-history-item/index.js");$gwx11_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_23 || [];
function gz$gwx11_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exchange-history-wrap'])
Z([[2,'&&'],[[7],[3,'historyData']],[[2,'!='],[[6],[[7],[3,'historyData']],[3,'length']],[1,0]]])
Z([[7],[3,'historyData']])
Z([3,'time'])
Z([3,'historyItem'])
Z([[6],[[7],[3,'item']],[3,'data']])
Z([3,'index'])
Z([[7],[3,'historyItem']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_23=true;
var x=['./pages/video_channel/interact-task/components/exchange-history/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_23_1()
var fEH=_n('view')
_rz(z,fEH,'class',0,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,1,e,s,gg)){cFH.wxVkey=1
var hGH=_v()
_(cFH,hGH)
var oHH=function(oJH,cIH,lKH,gg){
var tMH=_v()
_(lKH,tMH)
var eNH=function(oPH,bOH,xQH,gg){
var fSH=_n('exchange-history-item')
_rz(z,fSH,'historyInfo',7,oPH,bOH,gg)
_(xQH,fSH)
return xQH
}
tMH.wxXCkey=4
_2z(z,5,eNH,oJH,cIH,gg,tMH,'historyItem','index','index')
return lKH
}
hGH.wxXCkey=4
_2z(z,2,oHH,e,s,gg,hGH,'item','index','time')
}
else{cFH.wxVkey=2
}
cFH.wxXCkey=1
cFH.wxXCkey=3
_(r,fEH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-history/index.wxml'] = [$gwx11_XC_23, './pages/video_channel/interact-task/components/exchange-history/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-history/index.wxml'] = $gwx11_XC_23( './pages/video_channel/interact-task/components/exchange-history/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/exchange-history/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/exchange-history/index.js";define("pages/video_channel/interact-task/components/exchange-history/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}function t(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,r){function n(a,o){try{var i=t[a](o),c=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(c).then(function(e){n("next",e)},function(e){n("throw",e)});e(c)}return n("next")})}}var r=require("../../../../../bases/component.js"),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),a=require("../../../common/runtime");new r.JDComponent({properties:{},behaviors:[],data:{timeList:[],historyData:[]},observers:{},attached:function(){},ready:function(){this.getRedPacketList()},moved:function(){},detached:function(){},methods:{getRedPacketList:function(){var r=this;return t(a.mark(function t(){var o,i,c,u,s,d,f;return a.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.default.queryExchangeRecord();case 3:o=t.sent,console.log("-----兑换记录----",o),i=o.data,c=void 0===i?[]:i,o&&0===o.code&&o.data&&(u={},s=new Set,c.forEach(function(t){u[t.rewardTime]?u[t.rewardTime]=[].concat(e(u[t.rewardTime]),[t]):u[t.rewardTime]=[t],s.add(t.rewardTime)}),d=[].concat(e(s)),f=d.map(function(e){return{time:e,data:u[e]}}),console.log(d.size,f),r.setData({historyData:f})),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),console.log("报错---",t.t0);case 12:case"end":return t.stop()}},t,r,[[0,9]])}))()},handleClose:function(){this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/exchange-history/index.js'});require("pages/video_channel/interact-task/components/exchange-history/index.js");$gwx11_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_24 || [];
function gz$gwx11_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_24=true;
var x=['./pages/video_channel/interact-task/components/exchange-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_24_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-item/index.wxml'] = [$gwx11_XC_24, './pages/video_channel/interact-task/components/exchange-item/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-item/index.wxml'] = $gwx11_XC_24( './pages/video_channel/interact-task/components/exchange-item/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/exchange-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/exchange-item/index.js";define("pages/video_channel/interact-task/components/exchange-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}function n(e){return function(){var n=e.apply(this,arguments);return new Promise(function(e,t){function o(r,a){try{var c=n[r](a),i=c.value}catch(e){return void t(e)}if(!c.done)return Promise.resolve(i).then(function(e){o("next",e)},function(e){o("throw",e)});e(i)}return o("next")})}}var t=require("../../../../../bases/component.js"),o=require("../../../common/log"),r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),a=require("../../../../../common/utils"),c=e(require("../../../../../common/toast/toast")),i=e(require("../../popup")),s=require("../../../common/runtime"),u={data:{},created:function(){console.log(this),this.handleExchange=(0,a.throttle)(this.handleExchange,1e3)},ready:function(){},detached:function(){},computed:{},properties:{redPacketInfo:{type:Object,value:{}}},methods:{handleExchange:function(e){var t=this;return n(s.mark(function n(){var a,u,d,h;return s.wrap(function(n){for(;;)switch(n.prev=n.next){case 0:if((a=e.currentTarget.dataset.redpacketinfo).completionFlag){n.next=15;break}return n.prev=2,n.next=5,r.default.doExchange({encryptAssignmentId:a.encryptAssignmentId});case 5:u=n.sent,console.log("-----兑换结果----",u),d=u.data,h=void 0===d?{}:d,u&&0===u.code&&0===u.subCode&&u.data?i.show({exchangeSuccessShow:!0,redPacketInfo:h.hbInfo}):1022===u.subCode?i.show({exchangeFailShow:!0,failInfo:{title:"兑换失败,直播币不足",desc:"赶紧去做任务吧~",btnText:"去赚直播币吧",eventId:"W_jdgwxcx_VideoMission_ExchangeFail"}}):c.show({icon:"none",content:u.message||"系统开小差了，请稍后试试~"}),o.ZwReport.click({eid:"W_jdgwxcx_VideoMission_ExchangeMoney",pageId:"W_jdgwxcx_VideoMission",eparam:{subcode:u.subCode,value:u.data&&u.data.hbInfo&&u.data.hbInfo.discount?u.data.hbInfo.discount:"-100"}}),n.next=15;break;case 12:n.prev=12,n.t0=n.catch(2),c.show({icon:"none",content:"系统开小差了，请稍后试试~"});case 15:case"end":return n.stop()}},n,t,[[2,12]])}))()}}};new t.JDComponent(u);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/exchange-item/index.js'});require("pages/video_channel/interact-task/components/exchange-item/index.js");$gwx11_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_25 || [];
function gz$gwx11_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_25=true;
var x=['./pages/video_channel/interact-task/components/exchange-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-success/index.wxml'] = [$gwx11_XC_25, './pages/video_channel/interact-task/components/exchange-success/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-success/index.wxml'] = $gwx11_XC_25( './pages/video_channel/interact-task/components/exchange-success/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/exchange-success/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/exchange-success/index.js";define("pages/video_channel/interact-task/components/exchange-success/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js");require("../../../common/log");new e.JDComponent({properties:{redInfo:{type:Object,default:{}}},behaviors:[],data:{},observers:{},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{onButtonClose:function(){this.triggerEvent("close",{reportFlag:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/exchange-success/index.js'});require("pages/video_channel/interact-task/components/exchange-success/index.js");$gwx11_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_26 || [];
function gz$gwx11_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_26=true;
var x=['./pages/video_channel/interact-task/components/fail-common/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_26_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/fail-common/index.wxml'] = [$gwx11_XC_26, './pages/video_channel/interact-task/components/fail-common/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/fail-common/index.wxml'] = $gwx11_XC_26( './pages/video_channel/interact-task/components/fail-common/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/fail-common/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/fail-common/index.js";define("pages/video_channel/interact-task/components/fail-common/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component.js").JDComponent)({properties:{failInfo:{type:Object,value:{}}},methods:{onButtonClose:function(e){var t=e.currentTarget.dataset.failinfo;this.triggerEvent("close",{failInfo:t,reportFlag:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/fail-common/index.js'});require("pages/video_channel/interact-task/components/fail-common/index.js");$gwx11_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_27 || [];
function gz$gwx11_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'true'])
Z([3,'bottom'])
Z([[7],[3,'exchangeCenterShow']])
Z(z[2])
Z([3,'onCloseExchangeCenter'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_27=true;
var x=['./pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_27_1()
var oXH=_mz(z,'popup',['noClose',0,'positionType',1,'show',1],[],e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,3,e,s,gg)){lYH.wxVkey=1
var aZH=_n('exchange-center')
_rz(z,aZH,'bindclose',4,e,s,gg)
_(lYH,aZH)
}
lYH.wxXCkey=1
lYH.wxXCkey=3
_(r,oXH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'] = [$gwx11_XC_27, './pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'] = $gwx11_XC_27( './pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/red-envelopes/red-envelopes";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/red-envelopes/red-envelopes.js";define("pages/video_channel/interact-task/components/red-envelopes/red-envelopes.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./../../../../../common/utils"),t=require("../../../../../bases/component.js"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("./../../../api/index")),n=require("../../../common/log");new t.JDComponent({properties:{},behaviors:[],data:{exchangeCenterShow:!1,explainVisible:!1,dataInfo:{noData:!1,exchangeDate:"",exchangeStatus:!1,videoCoin:"",hb:"",tips:""}},observers:{},created:function(){this.onClickExplain=(0,e.throttle)(this.onClickExplain,500),this.onClickExchangeOpen=(0,e.throttle)(this.onClickExchangeOpen,1200)},methods:{initComponent:function(){var e=this;o.default.getChannelQueryHb({}).then(function(t){var o=t.data,n=t.message,a=t.subCode,i=t.code;if(0===a&&0===i){var c=o.exchangeDate,s=o.videoCoin,x=o.hb,r=o.tips,g=o.exchangeStatus;e._logExpoTotalBubble(),g?e._logExpoExchangeButton(0):e._logExpoExchangeButton(1),e.setData({dataInfo:{noData:!1,exchangeDate:c,exchangeStatus:g,videoCoin:s,hb:(Number(x)||0).toFixed(2),tips:r}})}else e.setData({dataInfo:{noData:!0}}),e._setErrorShow(n||"啊哦，系统出了点小问题，请稍后再试~")}).catch(function(t){e.setData({dataInfo:{noData:!0}}),e._setErrorShow("网络出了点小问题，请检查配置后再来看看~")})},onClickExplain:function(){this._logClickRedDesc(),this.setData({explainVisible:!this.data.explainVisible})},onClickExchangeOpen:function(){this._logClickRedExchange(0),this.setData({exchangeCenterShow:!0})},onClickExchangeClose:function(){this._logClickRedExchange(1)},_setErrorShow:function(e){this.triggerEvent("callback",{type:"error",data:{message:e}})},_logClickRedDesc:function(){n.ZwReport.click({eid:"W_jdgwxcx_video_RedDesc",pageId:"W_jdgwxcx_VideoMission",eparam:{}})},_logClickRedExchange:function(e){n.ZwReport.click({eid:"W_jdgwxcx_video_RedExchange",pageId:"W_jdgwxcx_VideoMission",eparam:{tytag:e}})},_logExpoTotalBubble:function(){n.ZwReport.exposure({eid:"W_jdgwxcx_video_TotalBubbleExpo",pageId:"W_jdgwxcx_VideoMission",eparam:{}})},_logExpoExchangeButton:function(e){n.ZwReport.exposure({eid:"W_jdgwxcx_video_ExchangeButtonExpo",pageId:"W_jdgwxcx_VideoMission",eparam:{tytag:e}})},onCloseExchangeCenter:function(){this.setData({exchangeCenterShow:!1}),this.initComponent()}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/red-envelopes/red-envelopes.js'});require("pages/video_channel/interact-task/components/red-envelopes/red-envelopes.js");$gwx11_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_28 || [];
function gz$gwx11_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'true'])
Z([3,'bottom'])
Z([[6],[[7],[3,'popupInfo']],[3,'visible']])
Z(z[2])
Z([3,'onPopupCloseClick'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_28=true;
var x=['./pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_28_1()
var e2H=_mz(z,'popup',['noClose',0,'positionType',1,'show',1],[],e,s,gg)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,3,e,s,gg)){b3H.wxVkey=1
var o4H=_n('exchange-history')
_rz(z,o4H,'bindclose',4,e,s,gg)
_(b3H,o4H)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
_(r,e2H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'] = [$gwx11_XC_28, './pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'] = $gwx11_XC_28( './pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/rule-reward/rule-reward";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/rule-reward/rule-reward.js";define("pages/video_channel/interact-task/components/rule-reward/rule-reward.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../../bases/component.js"),e=require("./../../../../../common/utils"),i=require("../../../common/log");new o.JDComponent({properties:{},behaviors:[],data:{popupInfo:{visible:!1}},observers:{},created:function(){this.onClickRule=(0,e.throttle)(this.onClickRule,1200),this.onMyRewardClick=(0,e.throttle)(this.onMyRewardClick,1200),this.onPopupCloseClick=(0,e.throttle)(this.onPopupCloseClick,1200)},methods:{onClickRule:function(){this._logClickRule(),this.$goto("https://wq.jd.com/webportal/event/33702")},onMyRewardClick:function(){i.ZwReport.click({eid:"W_jdgwxcx_VideoMission_record",pageId:"W_jdgwxcx_VideoMission",eparam:{}}),this.setData({popupInfo:{visible:!0}})},onPopupCloseClick:function(){this.setData({popupInfo:{visible:!1}})},_logClickRule:function(){i.ZwReport.click({eid:"W_jdgwxcx_video_Rule",pageId:"W_jdgwxcx_VideoMission",eparam:{}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/rule-reward/rule-reward.js'});require("pages/video_channel/interact-task/components/rule-reward/rule-reward.js");$gwx11_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_29 || [];
function gz$gwx11_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'signInfo']],[[6],[[7],[3,'signInfo']],[3,'signTasks']]],[[2,'!='],[[6],[[6],[[7],[3,'signInfo']],[3,'signTasks']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'signInfo']],[3,'signTasks']])
Z([3,'itemId'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'days']],[[6],[[6],[[7],[3,'signInfo']],[3,'signTasks']],[3,'length']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'days']],[[6],[[6],[[7],[3,'signInfo']],[3,'signTasks']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_29=true;
var x=['./pages/video_channel/interact-task/components/sign-in/sign-in.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_29_1()
var o6H=_v()
_(r,o6H)
if(_oz(z,0,e,s,gg)){o6H.wxVkey=1
var f7H=_v()
_(o6H,f7H)
var c8H=function(o0H,h9H,cAI,gg){
var lCI=_n('view')
var aDI=_v()
_(lCI,aDI)
if(_oz(z,3,o0H,h9H,gg)){aDI.wxVkey=1
}
var tEI=_v()
_(lCI,tEI)
if(_oz(z,4,o0H,h9H,gg)){tEI.wxVkey=1
}
aDI.wxXCkey=1
tEI.wxXCkey=1
_(cAI,lCI)
return cAI
}
f7H.wxXCkey=2
_2z(z,1,c8H,e,s,gg,f7H,'item','index','itemId')
}
o6H.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/sign-in/sign-in.wxml'] = [$gwx11_XC_29, './pages/video_channel/interact-task/components/sign-in/sign-in.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/sign-in/sign-in.wxml'] = $gwx11_XC_29( './pages/video_channel/interact-task/components/sign-in/sign-in.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/sign-in/sign-in";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/sign-in/sign-in.js";define("pages/video_channel/interact-task/components/sign-in/sign-in.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}function t(e){return function(){var t=e.apply(this,arguments);return new Promise(function(e,n){function r(o,i){try{var a=t[o](i),s=a.value}catch(e){return void n(e)}if(!a.done)return Promise.resolve(s).then(function(e){r("next",e)},function(e){r("throw",e)});e(s)}return r("next")})}}var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},r=require("../../../../../bases/component.js"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index")),i=require("../../../../../common/utils"),a=e(require("../../../common/dialog")),s=e(require("../../../../../common/toast/toast")),u=require("../../../common/log.js"),c=require("../../../common/runtime");new r.JDComponent({data:{signInfo:null,currentItem:{}},created:function(){this.handleSign=(0,i.throttle)(this.handleSign,1e3)},ready:function(){this.querySignList()},methods:{querySignList:function(){var e=this;return t(c.mark(function t(){var n,r;return c.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,o.default.querySignList();case 3:n=t.sent,console.log("-----签到面板数据----",n),r=n.data,n&&0===n.code&&n.data&&e.setData({signInfo:r}),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),console.log("报错---",t.t0);case 12:case"end":return t.stop()}},t,e,[[0,9]])}))()},handleSign:function(e){var r=this;return t(c.mark(function t(){var i,d,l,g,f,p,h,m;return c.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.currentTarget.dataset.signinfo,d=void 0===i?{}:i,l=d.itemId,g=d.signTasks,f=void 0===g?[]:g,2!==d.todaySignStatus){t.next=4;break}return t.abrupt("return",!1);case 4:return t.prev=4,t.next=7,o.default.doSign({itemId:l});case 7:p=t.sent,console.log("-----签到结果----",p),h=p.data,m=void 0===h?{}:h,p&&0===p.code&&p.data?(r.querySignList(),u.ZwReport.click({pageId:"W_jdgwxcx_VideoMission",eid:"W_jdgwxcx_VideoMission_SignupButton",eparam:{status:1}}),a.show({dialog:{signDialogShow:!0,signData:n({},m,{totalDays:f.length})}})):(u.ZwReport.click({pageId:"W_jdgwxcx_VideoMission",eid:"W_jdgwxcx_VideoMission_SignupButton",eparam:{status:0}}),s.show({content:p.message||"活动太火爆了，稍后再来看看~",icon:"none"})),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(4),console.log("报错---",t.t0);case 16:case"end":return t.stop()}},t,r,[[4,13]])}))()}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/sign-in/sign-in.js'});require("pages/video_channel/interact-task/components/sign-in/sign-in.js");$gwx11_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_30 || [];
function gz$gwx11_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[2,'!'],[[7],[3,'noData']]])
Z([3,'item'])
Z([[7],[3,'dataInfo']])
Z([3,'index'])
Z(z[2])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'taskStatus']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'taskStatus']],[1,0]])
Z([3,'onDoTaskClick'])
Z([3,'btn'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'videoId']])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z([[6],[[7],[3,'toastInfo']],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_30=true;
var x=['./pages/video_channel/interact-task/components/task/task.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_30_1()
var bGI=_n('view')
_rz(z,bGI,'class',0,e,s,gg)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,1,e,s,gg)){oHI.wxVkey=1
var xII=_v()
_(oHI,xII)
var oJI=function(cLI,fKI,hMI,gg){
var cOI=_n('view')
_rz(z,cOI,'class',5,cLI,fKI,gg)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,6,cLI,fKI,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,7,cLI,fKI,gg)){lQI.wxVkey=1
var aRI=_mz(z,'view',['bind:tap',8,'class',1,'data-item',2],[],cLI,fKI,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,11,cLI,fKI,gg)){tSI.wxVkey=1
}
var eTI=_v()
_(aRI,eTI)
if(_oz(z,12,cLI,fKI,gg)){eTI.wxVkey=1
}
tSI.wxXCkey=1
eTI.wxXCkey=1
_(lQI,aRI)
}
oPI.wxXCkey=1
lQI.wxXCkey=1
_(hMI,cOI)
return hMI
}
xII.wxXCkey=2
_2z(z,3,oJI,e,s,gg,xII,'item','index','index')
}
else{oHI.wxVkey=2
}
oHI.wxXCkey=1
_(r,bGI)
var bUI=_n('toast')
_rz(z,bUI,'visible',13,e,s,gg)
_(r,bUI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/task/task.wxml'] = [$gwx11_XC_30, './pages/video_channel/interact-task/components/task/task.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/task/task.wxml'] = $gwx11_XC_30( './pages/video_channel/interact-task/components/task/task.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/task/task";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/task/task.js";define("pages/video_channel/interact-task/components/task/task.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=Object.assign||function(o){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(o[i]=t[i])}return o},e=require("../../../../../bases/component.js"),t=function(o){return o&&o.__esModule?o:{default:o}}(require("./../../../api/index")),i=require("./../../../../../common/utils"),n=function(o){if(o&&o.__esModule)return o;var e={};if(null!=o)for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t]);return e.default=o,e}(require("./../../../../../common/localStorage")),s=require("../../../common/common"),a=require("../../../common/log"),r=getApp().systemInfo.SDKVersion,c=(0,i.compareVersion)(r,"2.15.0")>=0;new e.JDComponent({properties:{},behaviors:[],data:{noData:!1,dataInfo:[],toastInfo:{visible:!1,title:"恭喜获得",num:0}},observers:{},created:function(){this.onDoTaskClick=(0,i.throttle)(this.onDoTaskClick,1200),this.onOkTaskClick=(0,i.throttle)(this.onOkTaskClick,1200)},pageLifetimes:{show:function(){var e=this;console.log("onshow---"),n.get("nowdotask","").then(function(i){if(console.log("----storage-----",i),i){var s=JSON.parse(i);t.default.doChannelDoTask(o({},s)).then(function(o){var t=o.subCode,i=o.message,n=o.data,s=o.code;0===t&&0===s?(e._setToastShow(n.quantity||0),e.triggerEvent("callback",{type:"initPage"})):(1021===t&&e.triggerEvent("callback",{type:"initPage"}),e._setErrorShow(i||"啊哦，系统出了点小问题，稍后再来做任务吧~"))}).catch(function(o){e._setErrorShow("网络出了点小问题，请检查配置后再来看看~")}).finally(function(){n.remove("nowdotask")})}})}},methods:{initComponent:function(){var e=this;t.default.getChannelTaskList({}).then(function(t){var i=t.data,n=t.message,a=t.subCode,r=t.code;if(0===a&&0===r){e._logPvMission(0);var d=[];i&&i.forEach(function(o){o.videoId&&c&&d.push((0,s.getLiveInfoById)(o.videoId))}),Promise.all(d).then(function(t){var n=t.filter(function(o){return o.feedId&&o.nonceId}),s=[];i&&i.forEach(function(t){t.videoId&&c?n.forEach(function(i){t.videoId==i.videoId&&(e._logExpoLiveMission(t.videoId,t.taskStatus),s.push(o({},i,t)))}):t.jumpUrl&&(e._logExpoPageMission(t.jumpUrl),s.push(t))}),s.length?e.setData({dataInfo:s,noData:!1}):e.setData({noData:!0})})}else e._logPvMission(1),e.setData({noData:!0}),e._setErrorShow(n||"啊哦，系统出了点小问题，请稍后再试~")}).catch(function(o){e._logPvMission(2),e.setData({noData:!0}),e._setErrorShow("网络出了点小问题，请检查配置后再来看看~")})},onDoTaskClick:function(o){var e=this,t=o.currentTarget.dataset.item,i=t.appId,n=t.videoId,a=t.feedId,r=t.nonceId,c=t.jumpUrl;n&&a&&r?(0,s.openLive)({channelId:n,feedId:a,nonceId:r},function(o){1===o&&(e._logClickLiveMission(n,0,0),e._setStorage(t)),2===o&&e._logClickLiveMission(n,1,0)}):i?(this._setStorage(t),wx.navigateToMiniProgram({appId:i,path:c})):c&&(this._logClickPageMission(t.jumpUrl,0),this._setStorage(t),this.$goto(t.jumpUrl))},onOkTaskClick:function(o){var e=o.currentTarget.dataset.item,t=e.videoId,i=e.feedId,n=e.nonceId,s=e.jumpUrl;t&&i&&n?this._logClickLiveMission(t,1,1):s&&this._logClickPageMission(e.jumpUrl,1)},_setStorage:function(o){n.set("nowdotask",JSON.stringify(o),{expire:"1d"})},_setToastShow:function(e){this.setData({toastInfo:o({},this.data.toastInfo,{num:e,visible:!0})})},_setErrorShow:function(o){this.triggerEvent("callback",{type:"error",data:{message:o}})},_logPvMission:function(o){a.ZwReport.pv({eid:"W_jdgwxcx_VideoMission",pageId:"W_jdgwxcx_VideoMission",pparam:{tytype:o}})},_logClickLiveMission:function(o,e,t){a.ZwReport.click({eid:"W_jdgwxcx_video_LiveMission",pageId:"W_jdgwxcx_VideoMission",eparam:{contentid:o,tystate:e,buttonstate:t}})},_logClickPageMission:function(o,e){a.ZwReport.click({eid:"W_jdgwxcx_video_PageMission",pageId:"W_jdgwxcx_VideoMission",eparam:{activityurl:o,buttonstate:e}})},_logExpoLiveMission:function(o,e){a.ZwReport.exposure({eid:"W_jdgwxcx_video_LiveMissionExpo",pageId:"W_jdgwxcx_VideoMission",eparam:{contentid:o,buttonstate:e}})},_logExpoPageMission:function(o){a.ZwReport.exposure({eid:"W_jdgwxcx_video_PageMissionExpo",pageId:"W_jdgwxcx_VideoMission",eparam:{activityurl:o}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/task/task.js'});require("pages/video_channel/interact-task/components/task/task.js");$gwx11_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_31 || [];
function gz$gwx11_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([3,'page-container'])
Z([3,'onRedEnvelopesCallback'])
Z([3,'redEnvelopes'])
Z([3,'signIn'])
Z([3,'onTaskCallback'])
Z([3,'task'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[6],[[7],[3,'errorInfo']],[3,'visible']])
Z([[7],[3,'subsGuider']])
Z([3,'onCloseSignResult'])
Z([[6],[[7],[3,'dialog']],[3,'signDialogShow']])
Z(z[14])
Z(z[13])
Z([3,'signDialog'])
Z([3,'VideoMission'])
Z([[6],[[7],[3,'dialog']],[3,'signData']])
Z([3,'onCloseExchangeSuccess'])
Z([3,'center'])
Z([[7],[3,'popupExchangeSuccessShow']])
Z(z[22])
Z(z[20])
Z([[7],[3,'popupRedPacketInfo']])
Z([3,'onCloseExchangeFail'])
Z(z[21])
Z([[7],[3,'popupExchangeFailShow']])
Z(z[28])
Z(z[26])
Z([[7],[3,'popupFailInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_31=true;
var x=['./pages/video_channel/interact-task/index.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_31_1()
var xWI=e_[x[0]].i
_ai(xWI,x[1],e_,x[0],1,1)
_ai(xWI,x[2],e_,x[0],2,2)
var oXI=_n('view')
_rz(z,oXI,'class',0,e,s,gg)
var fYI=_n('rule-reward')
_(oXI,fYI)
var cZI=_n('view')
_rz(z,cZI,'class',1,e,s,gg)
var h1I=_mz(z,'red-envelopes',['bind:callback',2,'id',1],[],e,s,gg)
_(cZI,h1I)
var o2I=_n('sign-in')
_rz(z,o2I,'id',4,e,s,gg)
_(cZI,o2I)
var c3I=_mz(z,'task',['bind:callback',5,'id',1],[],e,s,gg)
_(cZI,c3I)
_(oXI,cZI)
_(r,oXI)
var o4I=_v()
_(r,o4I)
var l5I=_oz(z,8,e,s,gg)
var a6I=_gd(x[0],l5I,e_,d_)
if(a6I){
var t7I=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
o4I.wxXCkey=3
a6I(t7I,t7I,o4I,gg)
gg.f=cur_globalf
}
else _w(l5I,x[0],14,14)
var e8I=_v()
_(r,e8I)
var b9I=_oz(z,10,e,s,gg)
var o0I=_gd(x[0],b9I,e_,d_)
if(o0I){
var xAJ=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
e8I.wxXCkey=3
o0I(xAJ,xAJ,e8I,gg)
gg.f=cur_globalf
}
else _w(b9I,x[0],15,14)
var oBJ=_n('custom-toast')
_rz(z,oBJ,'visible',11,e,s,gg)
_(r,oBJ)
var fCJ=_n('subscribe-guider')
_rz(z,fCJ,'props',12,e,s,gg)
_(r,fCJ)
var cDJ=_mz(z,'popup',['bindclose',13,'show',1],[],e,s,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,15,e,s,gg)){hEJ.wxVkey=1
var oFJ=_mz(z,'sign-dialog',['bindclose',16,'id',1,'pageId',2,'signData',3],[],e,s,gg)
_(hEJ,oFJ)
}
hEJ.wxXCkey=1
hEJ.wxXCkey=3
_(r,cDJ)
var cGJ=_mz(z,'popup',['bindclose',20,'positionType',1,'show',2],[],e,s,gg)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,23,e,s,gg)){oHJ.wxVkey=1
var lIJ=_mz(z,'exchange-success',['bindclose',24,'redInfo',1],[],e,s,gg)
_(oHJ,lIJ)
}
oHJ.wxXCkey=1
oHJ.wxXCkey=3
_(r,cGJ)
var aJJ=_mz(z,'popup',['bindclose',26,'positionType',1,'show',2],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,29,e,s,gg)){tKJ.wxVkey=1
var eLJ=_mz(z,'fail-common',['bindclose',30,'failInfo',1],[],e,s,gg)
_(tKJ,eLJ)
}
tKJ.wxXCkey=1
tKJ.wxXCkey=3
_(r,aJJ)
xWI.pop()
xWI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/index.wxml'] = [$gwx11_XC_31, './pages/video_channel/interact-task/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/index.wxml'] = $gwx11_XC_31( './pages/video_channel/interact-task/index.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/index.js";define("pages/video_channel/interact-task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),o=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(o[n]=e[n]);return o.default=e,o}(require("./popup")),n=require("../common/log");new e.JDPage({el:"#VideoChannelInteractTask",data:{errorInfo:{visible:!1,message:""}},onReady:function(){this._initPage()},onRedEnvelopesCallback:function(e){var o=e.detail,n=o.type,i=o.data;"error"===n&&this._setErrorInfo(i.message)},onTaskCallback:function(e){var o=e.detail,n=o.type,i=o.data;"initPage"==n&&this._initPage(),"error"==n&&this._setErrorInfo(i.message)},_initPage:function(){this.selectComponent("#redEnvelopes").initComponent(),this.selectComponent("#task").initComponent()},_setErrorInfo:function(e){this.setData({errorInfo:{visible:!0,message:e}})},onCloseExchangeSuccess:function(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).detail;(e=void 0===e?{}:e).reportFlag&&n.ZwReport.click({eid:"W_jdgwxcx_VideoMission_ExchangeSuccess",pageId:"W_jdgwxcx_VideoMission",eparam:{}}),o.hide({exchangeSuccessShow:!1})},onCloseExchangeFail:function(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).detail,i=(e=void 0===e?{}:e).reportFlag,t=e.failInfo,a=void 0===t?{}:t;i&&n.ZwReport.click({eid:a.eventId,pageId:"W_jdgwxcx_VideoMission",eparam:{}}),o.hide({exchangeFailShow:!1})},onCloseSignResult:function(){try{var e=this.selectComponent("#signDialog");e&&e.handleNextDayClick()}catch(e){console.log(e)}}});
},{isPage:true,isComponent:true,currentFile:'pages/video_channel/interact-task/index.js'});require("pages/video_channel/interact-task/index.js");$gwx11_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_32 || [];
function gz$gwx11_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'groupData']],[3,'groupBenefit']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_32=true;
var x=['./pages/video_channel/join-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_32_1()
var oNJ=_v()
_(r,oNJ)
if(_oz(z,0,e,s,gg)){oNJ.wxVkey=1
}
oNJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/join-group/index.wxml'] = [$gwx11_XC_32, './pages/video_channel/join-group/index.wxml'];else __wxAppCode__['pages/video_channel/join-group/index.wxml'] = $gwx11_XC_32( './pages/video_channel/join-group/index.wxml' );
	;__wxRoute = "pages/video_channel/join-group/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/join-group/index.js";define("pages/video_channel/join-group/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../bases/page.js"),e=require("../../../common/utils"),r=require("../common/constants"),t=getApp().systemInfo.SDKVersion,o={el:"#app",data:{groupData:{},sCanTxt:"",groupBenefitArr:[],groupDefaultIcon:r.GROUP_DEFAULT_ICON},onLoad:function(){console.log("groupData:",this.pageParams);var a=this.pageParams.groupData,r=(void 0===a?{}:a).groupBenefit||"",o=(0,e.compareVersion)(t,"2.19.0")>=0?"长按识别二维码，添加社群小助手加入":"截图扫一扫二维码，添加社群小助手加入",s=r.split(" ");this.setData({groupData:this.pageParams.groupData,sCanTxt:o,groupBenefitArr:s.slice(0,3)})},methods:{}};new a.JDPage(o);
},{isPage:true,isComponent:true,currentFile:'pages/video_channel/join-group/index.js'});require("pages/video_channel/join-group/index.js");