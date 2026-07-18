var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('movie/components/bannerAd/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('movie/components/order/dynamicModal/dynamicModal',{"component":true,"usingComponents":{"richTag":"../richTag/richTag"}});__wxCodeSpace__.addComponentStaticConfig('movie/components/order/richTag/richTag',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/cinema/cinema',{"navigationBarTitleText":"影院","enablePullDownRefresh":true,"usingComponents":{"yoda":"../../../npm/@mtfe/yoda-static-weapp/yoda_modules/component/yoda/yoda"}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/cinema/movie',{"navigationBarTitleText":"上映影院与购票","enablePullDownRefresh":true,"usingComponents":{"yoda":"../../../npm/@mtfe/yoda-static-weapp/yoda_modules/component/yoda/yoda"}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/cinema/seat',{"navigationBarTitleText":"选座购票","usingComponents":{"yoda":"../../../npm/@mtfe/yoda-static-weapp/yoda_modules/component/yoda/yoda","dynamicModal":"../../components/order/dynamicModal/dynamicModal"}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/goods/buy',{"navigationBarTitleText":"提交订单","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/goods/order-detail',{"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/goods/order-result',{"navigationBarTitleText":"支付结果","enablePullDownRefresh":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/goods/refund/apply',{"navigationBarTitleText":"申请退款","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/goods/refund/detail',{"navigationBarTitleText":"退款详情","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/home/index',{"navigationBarTitleText":"电影","enablePullDownRefresh":true,"usingComponents":{"mt-back":"../../../index/components/mt-back/back","bannerAd":"../../components/bannerAd/index"}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/order/buy',{"navigationBarTitleText":"确认订单","usingComponents":{"dynamicModal":"../../components/order/dynamicModal/dynamicModal"}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/order/order',{"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"usingComponents":{"bannerAd":"../../components/bannerAd/index"}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/order/refund/apply',{"navigationBarTitleText":"申请退款","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('movie/pages/order/refund/detail',{"navigationBarTitleText":"退款详情","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("movie/pages/cinema/cinema",["movie/tpls/cinema/cinema-item","movie/tpls/deal","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/cinema/movie",["movie/tpls/_select-bar","movie/tpls/cinema/cinema-item","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/cinema/seat",["movie/pages/toast/toast","movie/tpls/access-limit","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/goods/buy",["movie/pages/goods/_notice","movie/pages/goods/_pack","movie/pages/goods/_refund-tags","movie/tpls/deal","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/goods/order-detail",["movie/pages/goods/_cinema","movie/pages/goods/_notice","movie/pages/goods/_pack","movie/pages/goods/_refund-tags","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/goods/order-result",["movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/goods/refund/apply",["movie/tpls/_apply","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/goods/refund/detail",["movie/tpls/_detail","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/home/_movie-cinema",["movie/tpls/_select-bar","movie/tpls/cinema/cinema-item"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/home/index",["movie/pages/home/_movie-cinema","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/order/buy",["movie/pages/order/_price-detail","movie/pages/order/_seats-info","movie/pages/order/_snack-list","movie/tpls/access-limit","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/order/order",["movie/pages/order/_seats-info","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/order/refund/apply",["movie/tpls/_apply","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/order/refund/detail",["movie/tpls/_detail","movie/tpls/footer"]);__wxCodeSpace__.addTemplateDependencies("movie/pages/toast/toast",["movie/tpls/footer"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15 || [];
function gz$gwx15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_1)return __WXML_GLOBAL__.ops_cached.$gwx15_1
__WXML_GLOBAL__.ops_cached.$gwx15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cinema-panel'])
Z([3,'onTapMap'])
Z([3,'mt-map'])
Z([3,'aspectFit'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/map.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_1);return __WXML_GLOBAL__.ops_cached.$gwx15_1
}
function gz$gwx15_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_2)return __WXML_GLOBAL__.ops_cached.$gwx15_2
__WXML_GLOBAL__.ops_cached.$gwx15_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-panel'])
Z([[6],[[7],[3,'terms']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_2);return __WXML_GLOBAL__.ops_cached.$gwx15_2
}
function gz$gwx15_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_3)return __WXML_GLOBAL__.ops_cached.$gwx15_3
__WXML_GLOBAL__.ops_cached.$gwx15_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pack-panel'])
Z([[6],[[7],[3,'menus']],[3,'length']])
Z([3,'pack'])
Z([[7],[3,'menus']])
Z([[6],[[7],[3,'pack']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_3);return __WXML_GLOBAL__.ops_cached.$gwx15_3
}
function gz$gwx15_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_4)return __WXML_GLOBAL__.ops_cached.$gwx15_4
__WXML_GLOBAL__.ops_cached.$gwx15_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refund-tags'])
Z([3,'mt-refund-tags'])
Z([a,[3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/'],[[2,'?:'],[[6],[[7],[3,'refundTag']],[3,'supportTimeRefund']],[1,'tick'],[1,'cross']],[3,'.png']])
Z([a,z[2][1],[[2,'?:'],[[6],[[7],[3,'refundTag']],[3,'supportExpireRefund']],[1,'tick'],[1,'cross']],z[2][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_4);return __WXML_GLOBAL__.ops_cached.$gwx15_4
}
function gz$gwx15_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_5)return __WXML_GLOBAL__.ops_cached.$gwx15_5
__WXML_GLOBAL__.ops_cached.$gwx15_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movie-item'])
Z([3,'onTapNavi'])
Z([3,'mt-movie-item'])
Z([a,[3,'/movie/pages/cinema/movie?movieId\x3d'],[[7],[3,'id']]])
Z([3,'b_movie_uhpfycqa_mc'])
Z([a,[3,'{ index: '],[[7],[3,'index']],[3,', movie_id: '],z[3][2],[3,' }']])
Z([3,'b_movie_uhpfycqa_mv'])
Z([3,'mt-none'])
Z([3,'mt-movie-image-container'])
Z([3,'mt-img'])
Z([3,'aspectFill'])
Z([[7],[3,'imageSrc']])
Z([[2,'==='],[[7],[3,'showst']],[1,4]])
Z([[7],[3,'rating']])
Z([3,'movie-cinema'])
Z([3,'mt-movie-cinema'])
Z([[6],[[7],[3,'mMovies']],[3,'length']])
Z([3,'onScrollMovie'])
Z([3,'movie-scroll'])
Z([3,'height: 320rpx;'])
Z([[7],[3,'mMovies']])
Z([3,'nm'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z(z[0])
Z([[9],[[9],[[9],[[9],[[8],'showBgModal',[[7],[3,'showBgModal']]],[[8],'selectBarItems',[[7],[3,'selectBarItems']]]],[[8],'selectItems',[[7],[3,'selectItems']]]],[[8],'selectedItems',[[7],[3,'selectedItems']]]],[[8],'activeAreaFilter',[[7],[3,'activeAreaFilter']]]])
Z([3,'select-bar'])
Z([[6],[[7],[3,'mCinemas']],[3,'length']])
Z([[7],[3,'mCinemas']])
Z(z[21])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'pagesource',[1,'home']]])
Z([3,'cinema-item'])
Z([[7],[3,'mDisabledCityPage']])
Z([[2,'==='],[[6],[[7],[3,'mCinemas']],[3,'length']],[1,0]])
Z([3,'mt-profile-empty'])
Z([3,'https://static.meituan.net/bs/myfe/wxapp/file/images/profile-empty.png'])
Z([[2,'&&'],[[6],[[7],[3,'mPaging']],[3,'hasMore']],[[6],[[7],[3,'mCinemas']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_5);return __WXML_GLOBAL__.ops_cached.$gwx15_5
}
function gz$gwx15_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_6)return __WXML_GLOBAL__.ops_cached.$gwx15_6
__WXML_GLOBAL__.ops_cached.$gwx15_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-detail'])
Z([[2,'&&'],[[7],[3,'movie']],[[6],[[7],[3,'movie']],[3,'length']]])
Z([3,'mt-modal-content'])
Z([[7],[3,'movie']])
Z([[6],[[7],[3,'item']],[3,'greyDesc']])
Z([3,'subitem'])
Z([[6],[[7],[3,'item']],[3,'subs']])
Z([[6],[[7],[3,'subitem']],[3,'greyDesc']])
Z([[2,'&&'],[[6],[[7],[3,'discount']],[3,'supportUnionPay']],[[6],[[7],[3,'discount']],[3,'select']]])
Z([[6],[[7],[3,'snack']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_6);return __WXML_GLOBAL__.ops_cached.$gwx15_6
}
function gz$gwx15_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_7)return __WXML_GLOBAL__.ops_cached.$gwx15_7
__WXML_GLOBAL__.ops_cached.$gwx15_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'seats'])
Z([3,'seat'])
Z([[7],[3,'seats']])
Z([3,'key'])
Z([[6],[[7],[3,'seat']],[3,'sectionName']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_7);return __WXML_GLOBAL__.ops_cached.$gwx15_7
}
function gz$gwx15_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_8)return __WXML_GLOBAL__.ops_cached.$gwx15_8
__WXML_GLOBAL__.ops_cached.$gwx15_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'snack-list'])
Z([[2,'>'],[[6],[[7],[3,'snackList']],[3,'length']],[1,0]])
Z([3,'mt-panel mt-snack-block'])
Z([[2,'!'],[[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']]])
Z(z[3])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/popcorn.png'])
Z([[6],[[7],[3,'dealUnionPromotion']],[3,'specifyDealPrefDesc']])
Z([3,'mt-snack-body'])
Z([[7],[3,'snackList']])
Z([3,'mt-panel mt-snack-panel mt-snack-box mt-flex mt-flex-row'])
Z([3,'onPreviewImage'])
Z([3,'mt-snack-img'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'aspectFill'])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'unionPromotionTag']])
Z([3,'mt-snack-content mt-flex mt-flex-column mt-flex-between mt-flex-top'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'recommendPersonNum']],[[6],[[7],[3,'item']],[3,'titleTag']]])
Z([[6],[[7],[3,'item']],[3,'recommendTag']])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/recommend-icon.png'])
Z([[6],[[7],[3,'item']],[3,'priceChange']])
Z([[2,'!'],[[7],[3,'showAllSnackList']]])
Z([[7],[3,'isShowAllNeedPay']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_8);return __WXML_GLOBAL__.ops_cached.$gwx15_8
}
function gz$gwx15_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_9)return __WXML_GLOBAL__.ops_cached.$gwx15_9
__WXML_GLOBAL__.ops_cached.$gwx15_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toast'])
Z([3,'toast_alert'])
Z([3,'toast_seats_limit_alert'])
Z([3,'toast_migrate_limit_alert'])
Z([3,'toast_seats_select_alert'])
Z([3,'toast_seats_select_alert2'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_9);return __WXML_GLOBAL__.ops_cached.$gwx15_9
}
function gz$gwx15_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_10)return __WXML_GLOBAL__.ops_cached.$gwx15_10
__WXML_GLOBAL__.ops_cached.$gwx15_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'listItem'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_10);return __WXML_GLOBAL__.ops_cached.$gwx15_10
}
function gz$gwx15_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_11)return __WXML_GLOBAL__.ops_cached.$gwx15_11
__WXML_GLOBAL__.ops_cached.$gwx15_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'infoItem'])
Z([a,[3,'mt-infoItem mt-'],[[2,'?:'],[[7],[3,'isFirst']],[1,''],[1,'one-px-border-top']]])
Z([[2,'&&'],[[7],[3,'isList']],[[7],[3,'value']]])
Z([[7],[3,'value']])
Z([[7],[3,'remarks']])
Z([3,'processItem'])
Z([3,'mt-processItemIcon'])
Z([a,[3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/'],[[7],[3,'theme']],[3,'refund-icon-'],[[7],[3,'code']],[3,'.png']])
Z([[7],[3,'totalMoney']])
Z([[2,'!=='],[[7],[3,'refundComplete']],[1,false]])
Z([3,'mt-panel'])
Z([3,'mt-money'])
Z([[10],[[7],[3,'totalMoney']]])
Z(z[0])
Z([[6],[[7],[3,'promoDetail']],[3,'value']])
Z([[10],[[7],[3,'promoDetail']]])
Z(z[0])
Z([[6],[[7],[3,'accounts']],[3,'value']])
Z([[10],[[7],[3,'accounts']]])
Z(z[0])
Z([[6],[[7],[3,'time']],[3,'value']])
Z([[10],[[7],[3,'time']]])
Z(z[0])
Z([[6],[[6],[[7],[3,'process']],[3,'mySteps']],[3,'length']])
Z(z[10])
Z([[6],[[7],[3,'process']],[3,'mySteps']])
Z([[9],[[8],'theme',[[7],[3,'theme']]],[[10],[[7],[3,'item']]]])
Z(z[5])
Z([3,'p'])
Z([3,'parent'])
Z([[6],[[7],[3,'process']],[3,'mtSteps']])
Z([[2,'>'],[[6],[[6],[[7],[3,'process']],[3,'mtSteps']],[3,'length']],[1,1]])
Z([3,'mt-leftPadding'])
Z([[2,'=='],[[7],[3,'p']],[1,0]])
Z([3,'c'])
Z([3,'child'])
Z([[6],[[7],[3,'parent']],[3,'nodes']])
Z([[9],[[8],'theme',[[7],[3,'theme']]],[[10],[[7],[3,'child']]]])
Z(z[5])
Z([[7],[3,'showApplyRefundButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_11);return __WXML_GLOBAL__.ops_cached.$gwx15_11
}
function gz$gwx15_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_12)return __WXML_GLOBAL__.ops_cached.$gwx15_12
__WXML_GLOBAL__.ops_cached.$gwx15_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'select-bar'])
Z([3,'doNothing'])
Z([3,'mt-select-bar'])
Z([3,'select-body'])
Z([[9],[[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,0]],[3,'isActive']]]],[[8],'selectItems',[[7],[3,'selectItems']]]],[[8],'activeAreaFilter',[[7],[3,'activeAreaFilter']]]],[[8],'selectedItems',[[7],[3,'selectedItems']]]])
Z([3,'area-selector'])
Z([[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,1]],[3,'isActive']]]],[[8],'subItems',[[6],[[6],[[7],[3,'selectItems']],[3,'brand']],[3,'subItems']]]],[[8],'selected',[[6],[[7],[3,'selectedItems']],[3,'brandId']]]])
Z([3,'brand-selector'])
Z([[9],[[9],[[9],[[9],[[8],'hidden',[[2,'!'],[[6],[[6],[[7],[3,'selectBarItems']],[1,2]],[3,'isActive']]]],[[8],'serviceItems',[[6],[[6],[[7],[3,'selectItems']],[3,'service']],[3,'subItems']]]],[[8],'hallItems',[[6],[[6],[[7],[3,'selectItems']],[3,'hallType']],[3,'subItems']]]],[[8],'selectedService',[[6],[[7],[3,'selectedItems']],[3,'serviceId']]]],[[8],'selectedHall',[[6],[[7],[3,'selectedItems']],[3,'hallType']]]])
Z([3,'feature-selector'])
Z(z[7])
Z(z[7])
Z([[7],[3,'hidden']])
Z(z[9])
Z(z[5])
Z([3,'area-container mt-flex'])
Z([3,'onTapFirstLVItems'])
Z([3,'first-level-filter'])
Z([3,'height:100%'])
Z([3,'second-level-filter'])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx15_12);return __WXML_GLOBAL__.ops_cached.$gwx15_12
}
function gz$gwx15_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_13)return __WXML_GLOBAL__.ops_cached.$gwx15_13
__WXML_GLOBAL__.ops_cached.$gwx15_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'access-limit-modal'])
Z([[7],[3,'showAccessLimitModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_13);return __WXML_GLOBAL__.ops_cached.$gwx15_13
}
function gz$gwx15_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_14)return __WXML_GLOBAL__.ops_cached.$gwx15_14
__WXML_GLOBAL__.ops_cached.$gwx15_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cinema-item'])
Z([3,'onTapNavi'])
Z([3,'mt-cinema-item'])
Z([a,[3,'/movie/pages/cinema/cinema?cinemaId\x3d'],[[7],[3,'id']],[3,'\x26movieId\x3d'],[[7],[3,'movieId']],[3,'\x26day\x3d'],[[7],[3,'day']]])
Z([3,'b_movie_0mhrznow_mc'])
Z([a,[3,'{ cinemaid: '],z[3][2],[3,', index: '],[[7],[3,'index']],[3,', custom: { pagesource: \x27'],[[7],[3,'pagesource']],[3,'\x27 } }']])
Z([[2,'==='],[[7],[3,'mark']],[1,3]])
Z([[2,'==='],[[7],[3,'mark']],[1,2]])
Z([[2,'==='],[[7],[3,'mark']],[1,1]])
Z([3,'mt-cinema-item-title mt-two-columns'])
Z([3,'mt-promotion-tag-list'])
Z([[6],[[7],[3,'promotion']],[3,'platformActivityTag']])
Z([[6],[[7],[3,'promotion']],[3,'merchantActivityTag']])
Z([[6],[[7],[3,'promotion']],[3,'couponPromotionTag']])
Z([[7],[3,'distance']])
Z([3,'mt-tag-list'])
Z([[6],[[7],[3,'tag']],[3,'sell']])
Z([[6],[[7],[3,'tag']],[3,'allowRefund']])
Z([[6],[[7],[3,'tag']],[3,'endorse']])
Z([[6],[[7],[3,'tag']],[3,'snack']])
Z([[6],[[7],[3,'tag']],[3,'vipTag']])
Z([[2,'||'],[[6],[[7],[3,'plist']],[3,'length']],[[7],[3,'showTimes']]])
Z([3,'mt-show-list'])
Z([[7],[3,'plist']])
Z([3,'mt-plist-container'])
Z([3,'true'])
Z([3,'p'])
Z(z[23])
Z([3,'tapShow'])
Z([3,'mt-show'])
Z(z[3][6])
Z([[6],[[7],[3,'p']],[3,'showId']])
Z([[6],[[7],[3,'p']],[3,'seqNo']])
Z([[6],[[7],[3,'p']],[3,'ticketStatus']])
Z([[6],[[7],[3,'p']],[3,'nextDay']])
Z([3,'mt-promotion-list'])
Z(z[11])
Z(z[12])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx15_14);return __WXML_GLOBAL__.ops_cached.$gwx15_14
}
function gz$gwx15_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_15)return __WXML_GLOBAL__.ops_cached.$gwx15_15
__WXML_GLOBAL__.ops_cached.$gwx15_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'deal-item'])
Z([3,'mt-deal mt-clearfix'])
Z([3,'mt-deal-img'])
Z([3,'onPreviewImage'])
Z([[7],[3,'imageUrl']])
Z([3,'aspectFill'])
Z(z[4])
Z([[7],[3,'cardTag']])
Z([3,'mt-words mt-flex mt-flex-column mt-flex-between'])
Z([[6],[[7],[3,'validTime']],[3,'length']])
Z([3,'mt-price-block'])
Z([[7],[3,'promotionLogo']])
Z([[2,'>'],[[7],[3,'value']],[[7],[3,'price']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideBuyBtn']]],[[2,'==='],[[7],[3,'buyButton']],[1,0]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideBuyBtn']]],[[2,'==='],[[7],[3,'buyButton']],[1,1]]])
Z([3,'deal-list'])
Z([[2,'&&'],[[7],[3,'dealList']],[[6],[[7],[3,'dealList']],[3,'length']]])
Z([3,'mt-deal-list'])
Z(z[15])
Z([[7],[3,'dealList']])
Z([3,'onTapDeal'])
Z([a,[3,'/movie/pages/goods/buy?dealId\x3d'],[[6],[[7],[3,'item']],[3,'dealId']],[3,'\x26cinemaId\x3d'],[[7],[3,'cinemaId']]])
Z([[7],[3,'dealClickBid']])
Z([[10],[[7],[3,'item']]])
Z(z[0])
Z([[2,'!'],[[7],[3,'showingAllDealList']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_15);return __WXML_GLOBAL__.ops_cached.$gwx15_15
}
function gz$gwx15_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_16)return __WXML_GLOBAL__.ops_cached.$gwx15_16
__WXML_GLOBAL__.ops_cached.$gwx15_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'toast']])
Z([[7],[3,'errPage']])
Z([3,'tapRefresh'])
Z([3,'mt-error-page mt-middle-center-page'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/lost.png'])
Z([[7],[3,'err_title']])
Z([[7],[3,'err_content']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_16);return __WXML_GLOBAL__.ops_cached.$gwx15_16
}
__WXML_GLOBAL__.ops_set.$gwx15=z;
__WXML_GLOBAL__.ops_init.$gwx15=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./movie/pages/goods/_cinema.wxml','./movie/pages/goods/_notice.wxml','./movie/pages/goods/_pack.wxml','./movie/pages/goods/_refund-tags.wxml','./movie/pages/home/_movie-cinema.wxml','/movie/tpls/cinema/cinema-item.wxml','/movie/tpls/_select-bar.wxml','./movie/pages/order/_price-detail.wxml','./movie/pages/order/_seats-info.wxml','./movie/pages/order/_snack-list.wxml','./movie/pages/toast/toast.wxml','/movie/tpls/footer.wxml','./movie/tpls/_apply.wxml','./movie/tpls/_detail.wxml','./movie/tpls/_select-bar.wxml','./movie/tpls/access-limit.wxml','./movie/tpls/cinema/cinema-item.wxml','./movie/tpls/deal.wxml','./movie/tpls/footer.wxml'];d_[x[0]]={}
d_[x[0]]["cinema-panel"]=function(e,s,r,gg){
var z=gz$gwx15_1()
var b=x[0]+':cinema-panel'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/goods/_cinema.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var xC=_mz(z,'image',['mode',3,'src',1],[],e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["notice-panel"]=function(e,s,r,gg){
var z=gz$gwx15_2()
var b=x[1]+':notice-panel'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/goods/_notice.wxml"],"",1)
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
var z=gz$gwx15_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["pack-panel"]=function(e,s,r,gg){
var z=gz$gwx15_3()
var b=x[2]+':pack-panel'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/goods/_pack.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,4,cF,fE,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,3,oD,e,s,gg,xC,'pack','index','')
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
var z=gz$gwx15_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["refund-tags"]=function(e,s,r,gg){
var z=gz$gwx15_4()
var b=x[3]+':refund-tags'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/goods/_refund-tags.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_n('image')
_rz(z,xC,'src',2,e,s,gg)
_(oB,xC)
var oD=_n('image')
_rz(z,oD,'src',3,e,s,gg)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx15_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["movie-item"]=function(e,s,r,gg){
var z=gz$gwx15_5()
var b=x[4]+':movie-item'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/home/_movie-cinema.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['catchtap',1,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'hoverClass',6],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',8,e,s,gg)
var cF=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,12,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,13,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["movie-cinema"]=function(e,s,r,gg){
var z=gz$gwx15_5()
var b=x[4]+':movie-cinema'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/home/_movie-cinema.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',15,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,16,e,s,gg)){oD.wxVkey=1
var oH=_mz(z,'scroll-view',['scrollX',-1,'bindscroll',17,'id',1,'style',2],[],e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
var oP=_oz(z,23,aL,lK,gg)
var xQ=_gd(x[4],oP,e_,d_)
if(xQ){
var oR=_1z(z,22,aL,lK,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[4],1,1039)
return tM
}
cI.wxXCkey=2
_2z(z,20,oJ,e,s,gg,cI,'item','index','nm')
_(oD,oH)
}
var fS=_v()
_(xC,fS)
var cT=_oz(z,25,e,s,gg)
var hU=_gd(x[4],cT,e_,d_)
if(hU){
var oV=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
fS.wxXCkey=3
hU(oV,oV,fS,gg)
gg.f=cur_globalf
}
else _w(cT,x[4],1,1165)
var fE=_v()
_(xC,fE)
if(_oz(z,26,e,s,gg)){fE.wxVkey=1
var cW=_v()
_(fE,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_v()
_(t1,b3)
var o4=_oz(z,30,aZ,lY,gg)
var x5=_gd(x[4],o4,e_,d_)
if(x5){
var o6=_1z(z,29,aZ,lY,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[4],1,1476)
return t1
}
cW.wxXCkey=2
_2z(z,27,oX,e,s,gg,cW,'item','index','nm')
}
var cF=_v()
_(xC,cF)
if(_oz(z,31,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,32,e,s,gg)){hG.wxVkey=1
var f7=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(hG,f7)
}
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
hG.wxXCkey=3
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,35,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx15_5()
var cF=e_[x[4]].i
_ai(cF,x[5],e_,x[4],1,1)
_ai(cF,x[6],e_,x[4],1,53)
cF.pop()
cF.pop()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[x[5],x[6]],ic:[]}
d_[x[7]]={}
d_[x[7]]["price-detail"]=function(e,s,r,gg){
var z=gz$gwx15_6()
var b=x[7]+':price-detail'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/_price-detail.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,4,cI,oH,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
if(_oz(z,7,oP,bO,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
return xQ
}
tM.wxXCkey=2
_2z(z,6,eN,cI,oH,gg,tM,'subitem','index','')
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,3,hG,e,s,gg,cF,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx15_6()
return r
}
e_[x[7]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["seats"]=function(e,s,r,gg){
var z=gz$gwx15_7()
var b=x[8]+':seats'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/_seats-info.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,4,fE,oD,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,2,xC,e,s,gg,oB,'seat','index','key')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx15_7()
return r
}
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["snack-list"]=function(e,s,r,gg){
var z=gz$gwx15_8()
var b=x[9]+':snack-list'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/_snack-list.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var cF=_v()
_(oD,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
var hG=_n('image')
_rz(z,hG,'src',5,e,s,gg)
_(cF,hG)
}
cF.wxXCkey=1
cF.wxXCkey=3
}
var fE=_v()
_(xC,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
}
var oH=_n('view')
_rz(z,oH,'class',7,e,s,gg)
var lK=_v()
_(oH,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_n('view')
_rz(z,xQ,'class',9,eN,tM,gg)
var fS=_mz(z,'image',['catchtap',10,'class',1,'data-img',2,'mode',3,'src',4],[],eN,tM,gg)
_(xQ,fS)
var oR=_v()
_(xQ,oR)
if(_oz(z,15,eN,tM,gg)){oR.wxVkey=1
}
var cT=_n('view')
_rz(z,cT,'class',16,eN,tM,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,17,eN,tM,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,18,eN,tM,gg)){oV.wxVkey=1
var oX=_n('image')
_rz(z,oX,'src',19,eN,tM,gg)
_(oV,oX)
}
var cW=_v()
_(cT,cW)
if(_oz(z,20,eN,tM,gg)){cW.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
oV.wxXCkey=3
cW.wxXCkey=1
_(xQ,cT)
oR.wxXCkey=1
_(bO,xQ)
return bO
}
lK.wxXCkey=4
_2z(z,8,aL,e,s,gg,lK,'item','index','')
var cI=_v()
_(oH,cI)
if(_oz(z,21,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,22,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(xC,oH)
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx15_8()
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["toast"]=function(e,s,r,gg){
var z=gz$gwx15_9()
var b=x[10]+':toast'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/toast/toast.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[10]]["toast_alert"]=function(e,s,r,gg){
var z=gz$gwx15_9()
var b=x[10]+':toast_alert'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/toast/toast.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[10]]["toast_seats_limit_alert"]=function(e,s,r,gg){
var z=gz$gwx15_9()
var b=x[10]+':toast_seats_limit_alert'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/toast/toast.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[10]]["toast_migrate_limit_alert"]=function(e,s,r,gg){
var z=gz$gwx15_9()
var b=x[10]+':toast_migrate_limit_alert'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/toast/toast.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[10]]["toast_seats_select_alert"]=function(e,s,r,gg){
var z=gz$gwx15_9()
var b=x[10]+':toast_seats_select_alert'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/toast/toast.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[10]]["toast_seats_select_alert2"]=function(e,s,r,gg){
var z=gz$gwx15_9()
var b=x[10]+':toast_seats_select_alert2'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/toast/toast.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx15_9()
var lK=e_[x[10]].j
_ic(x[11],e_,x[10],e,s,r,gg);
lK.pop()
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[x[11]]}
d_[x[12]]={}
d_[x[12]]["listItem"]=function(e,s,r,gg){
var z=gz$gwx15_10()
var b=x[12]+':listItem'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/_apply.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx15_10()
return r
}
e_[x[12]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["infoItem"]=function(e,s,r,gg){
var z=gz$gwx15_11()
var b=x[13]+':infoItem'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/_detail.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[13]]["processItem"]=function(e,s,r,gg){
var z=gz$gwx15_11()
var b=x[13]+':processItem'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/_detail.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx15_11()
var eN=_v()
_(r,eN)
if(_oz(z,8,e,s,gg)){eN.wxVkey=1
var bO=_n('view')
var oP=_v()
_(bO,oP)
if(_oz(z,9,e,s,gg)){oP.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',10,e,s,gg)
var cW=_v()
_(fS,cW)
var oX=_oz(z,13,e,s,gg)
var lY=_gd(x[13],oX,e_,d_)
if(lY){
var aZ=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[13],1,966)
var cT=_v()
_(fS,cT)
if(_oz(z,14,e,s,gg)){cT.wxVkey=1
var t1=_v()
_(cT,t1)
var e2=_oz(z,16,e,s,gg)
var b3=_gd(x[13],e2,e_,d_)
if(b3){
var o4=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[13],1,1044)
}
var hU=_v()
_(fS,hU)
if(_oz(z,17,e,s,gg)){hU.wxVkey=1
var x5=_v()
_(hU,x5)
var o6=_oz(z,19,e,s,gg)
var f7=_gd(x[13],o6,e_,d_)
if(f7){
var c8=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[13],1,1136)
}
var oV=_v()
_(fS,oV)
if(_oz(z,20,e,s,gg)){oV.wxVkey=1
var h9=_v()
_(oV,h9)
var o0=_oz(z,22,e,s,gg)
var cAB=_gd(x[13],o0,e_,d_)
if(cAB){
var oBB=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[13],1,1222)
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
_(oP,fS)
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,23,e,s,gg)){xQ.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',24,e,s,gg)
var aDB=_v()
_(lCB,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_v()
_(oHB,oJB)
var fKB=_oz(z,27,bGB,eFB,gg)
var cLB=_gd(x[13],fKB,e_,d_)
if(cLB){
var hMB=_1z(z,26,bGB,eFB,gg) || {}
var cur_globalf=gg.f
oJB.wxXCkey=3
cLB(hMB,hMB,oJB,gg)
gg.f=cur_globalf
}
else _w(fKB,x[13],1,1579)
return oHB
}
aDB.wxXCkey=2
_2z(z,25,tEB,e,s,gg,aDB,'item','index','')
var oNB=_v()
_(lCB,oNB)
var cOB=function(lQB,oPB,aRB,gg){
var eTB=_v()
_(aRB,eTB)
if(_oz(z,31,lQB,oPB,gg)){eTB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',32,lQB,oPB,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,33,lQB,oPB,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_v()
_(h1B,c3B)
var o4B=_oz(z,38,cZB,fYB,gg)
var l5B=_gd(x[13],o4B,e_,d_)
if(l5B){
var a6B=_1z(z,37,cZB,fYB,gg) || {}
var cur_globalf=gg.f
c3B.wxXCkey=3
l5B(a6B,a6B,c3B,gg)
gg.f=cur_globalf
}
else _w(o4B,x[13],1,2156)
return h1B
}
xWB.wxXCkey=2
_2z(z,36,oXB,lQB,oPB,gg,xWB,'child','c','')
oVB.wxXCkey=1
_(eTB,bUB)
}
eTB.wxXCkey=1
return aRB
}
oNB.wxXCkey=2
_2z(z,30,cOB,e,s,gg,oNB,'parent','p','')
_(xQ,lCB)
}
var oR=_v()
_(bO,oR)
if(_oz(z,39,e,s,gg)){oR.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
_(eN,bO)
}
eN.wxXCkey=1
return r
}
e_[x[13]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
d_[x[14]]["select-bar"]=function(e,s,r,gg){
var z=gz$gwx15_12()
var b=x[14]+':select-bar'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/_select-bar.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
var fE=_oz(z,5,e,s,gg)
var cF=_gd(x[14],fE,e_,d_)
if(cF){
var hG=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[14],1,647)
var oH=_v()
_(xC,oH)
var cI=_oz(z,7,e,s,gg)
var oJ=_gd(x[14],cI,e_,d_)
if(oJ){
var lK=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[14],1,783)
var aL=_v()
_(xC,aL)
var tM=_oz(z,9,e,s,gg)
var eN=_gd(x[14],tM,e_,d_)
if(eN){
var bO=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[14],1,945)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[14]]["brand-selector"]=function(e,s,r,gg){
var z=gz$gwx15_12()
var b=x[14]+':brand-selector'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/_select-bar.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['scrollY',-1,'class',11,'hidden',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[14]]["feature-selector"]=function(e,s,r,gg){
var z=gz$gwx15_12()
var b=x[14]+':feature-selector'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/_select-bar.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[14]]["area-selector"]=function(e,s,r,gg){
var z=gz$gwx15_12()
var b=x[14]+':area-selector'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/_select-bar.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',15,e,s,gg)
var xC=_mz(z,'scroll-view',['scrollY',-1,'bindtap',16,'class',1,'style',2],[],e,s,gg)
_(oB,xC)
var oD=_mz(z,'scroll-view',['scrollY',-1,'class',19,'style',1],[],e,s,gg)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx15_12()
return r
}
e_[x[14]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
d_[x[15]]["access-limit-modal"]=function(e,s,r,gg){
var z=gz$gwx15_13()
var b=x[15]+':access-limit-modal'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/access-limit.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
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
var m12=function(e,s,r,gg){
var z=gz$gwx15_13()
return r
}
e_[x[15]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
d_[x[16]]["cinema-item"]=function(e,s,r,gg){
var z=gz$gwx15_14()
var b=x[16]+':cinema-item'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/cinema/cinema-item.wxml"],"",1)
if(p_[b]){_wl(b,x[16]);return}
p_[b]=true
try{
var oB=_mz(z,'navigator',['catchtap',1,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
}
var hG=_n('view')
_rz(z,hG,'class',9,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',10,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,11,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,12,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,13,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,14,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(oB,hG)
var tM=_n('view')
_rz(z,tM,'class',15,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,16,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,17,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(tM,oP)
if(_oz(z,18,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(tM,xQ)
if(_oz(z,19,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(tM,oR)
if(_oz(z,20,e,s,gg)){oR.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
_(oB,tM)
var cF=_v()
_(oB,cF)
if(_oz(z,21,e,s,gg)){cF.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',22,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,23,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'scroll-view',['class',24,'scrollX',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'navigator',['catchtap',28,'class',1,'data-day',2,'data-id',3,'data-seqno',4,'data-status',5],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,34,lY,oX,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,27,cW,e,s,gg,oV,'p','index','')
_(cT,hU)
}
else{cT.wxVkey=2
}
cT.wxXCkey=1
cT.wxXCkey=3
_(cF,fS)
}
var o4=_n('view')
_rz(z,o4,'class',35,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,36,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,37,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(o4,f7)
if(_oz(z,38,e,s,gg)){f7.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
_(oB,o4)
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx15_14()
return r
}
e_[x[16]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
d_[x[17]]["deal-item"]=function(e,s,r,gg){
var z=gz$gwx15_15()
var b=x[17]+':deal-item'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/deal.wxml"],"",1)
if(p_[b]){_wl(b,x[17]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var fE=_mz(z,'image',['catchtap',3,'data-img',1,'mode',2,'src',3],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
var cF=_n('view')
_rz(z,cF,'class',8,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
var oH=_n('view')
_rz(z,oH,'class',10,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,11,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,12,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oH,aL)
if(_oz(z,14,e,s,gg)){aL.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(cF,oH)
hG.wxXCkey=1
_(oB,cF)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[17]]["deal-list"]=function(e,s,r,gg){
var z=gz$gwx15_15()
var b=x[17]+':deal-list'
r.wxVkey=b
gg.f=$gdc(f_["./movie/tpls/deal.wxml"],"",1)
if(p_[b]){_wl(b,x[17]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,16,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',17,'id',1],[],e,s,gg)
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['bindtap',20,'data-url',1,'data-val_bid',2],[],oH,hG,gg)
var aL=_v()
_(lK,aL)
var tM=_oz(z,24,oH,hG,gg)
var eN=_gd(x[17],tM,e_,d_)
if(eN){
var bO=_1z(z,23,oH,hG,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[17],1,1672)
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,19,cF,e,s,gg,fE,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,25,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx15_15()
return r
}
e_[x[17]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx15_16()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(r,fCC)
if(_oz(z,1,e,s,gg)){fCC.wxVkey=1
var cDC=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cGC=_n('image')
_rz(z,cGC,'src',4,e,s,gg)
_(cDC,cGC)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,5,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,6,e,s,gg)){oFC.wxVkey=1
}
hEC.wxXCkey=1
oFC.wxXCkey=1
_(fCC,cDC)
}
oBC.wxXCkey=1
fCC.wxXCkey=1
fCC.wxXCkey=3
return r
}
e_[x[18]]={f:m15,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/_cinema.wxml'] = [$gwx15, './movie/pages/goods/_cinema.wxml'];else __wxAppCode__['movie/pages/goods/_cinema.wxml'] = $gwx15( './movie/pages/goods/_cinema.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/_notice.wxml'] = [$gwx15, './movie/pages/goods/_notice.wxml'];else __wxAppCode__['movie/pages/goods/_notice.wxml'] = $gwx15( './movie/pages/goods/_notice.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/_pack.wxml'] = [$gwx15, './movie/pages/goods/_pack.wxml'];else __wxAppCode__['movie/pages/goods/_pack.wxml'] = $gwx15( './movie/pages/goods/_pack.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/_refund-tags.wxml'] = [$gwx15, './movie/pages/goods/_refund-tags.wxml'];else __wxAppCode__['movie/pages/goods/_refund-tags.wxml'] = $gwx15( './movie/pages/goods/_refund-tags.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/home/_movie-cinema.wxml'] = [$gwx15, './movie/pages/home/_movie-cinema.wxml'];else __wxAppCode__['movie/pages/home/_movie-cinema.wxml'] = $gwx15( './movie/pages/home/_movie-cinema.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/_price-detail.wxml'] = [$gwx15, './movie/pages/order/_price-detail.wxml'];else __wxAppCode__['movie/pages/order/_price-detail.wxml'] = $gwx15( './movie/pages/order/_price-detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/_seats-info.wxml'] = [$gwx15, './movie/pages/order/_seats-info.wxml'];else __wxAppCode__['movie/pages/order/_seats-info.wxml'] = $gwx15( './movie/pages/order/_seats-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/_snack-list.wxml'] = [$gwx15, './movie/pages/order/_snack-list.wxml'];else __wxAppCode__['movie/pages/order/_snack-list.wxml'] = $gwx15( './movie/pages/order/_snack-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/toast/toast.wxml'] = [$gwx15, './movie/pages/toast/toast.wxml'];else __wxAppCode__['movie/pages/toast/toast.wxml'] = $gwx15( './movie/pages/toast/toast.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/tpls/_apply.wxml'] = [$gwx15, './movie/tpls/_apply.wxml'];else __wxAppCode__['movie/tpls/_apply.wxml'] = $gwx15( './movie/tpls/_apply.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/tpls/_detail.wxml'] = [$gwx15, './movie/tpls/_detail.wxml'];else __wxAppCode__['movie/tpls/_detail.wxml'] = $gwx15( './movie/tpls/_detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/tpls/_select-bar.wxml'] = [$gwx15, './movie/tpls/_select-bar.wxml'];else __wxAppCode__['movie/tpls/_select-bar.wxml'] = $gwx15( './movie/tpls/_select-bar.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/tpls/access-limit.wxml'] = [$gwx15, './movie/tpls/access-limit.wxml'];else __wxAppCode__['movie/tpls/access-limit.wxml'] = $gwx15( './movie/tpls/access-limit.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/tpls/cinema/cinema-item.wxml'] = [$gwx15, './movie/tpls/cinema/cinema-item.wxml'];else __wxAppCode__['movie/tpls/cinema/cinema-item.wxml'] = $gwx15( './movie/tpls/cinema/cinema-item.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/tpls/deal.wxml'] = [$gwx15, './movie/tpls/deal.wxml'];else __wxAppCode__['movie/tpls/deal.wxml'] = $gwx15( './movie/tpls/deal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/tpls/footer.wxml'] = [$gwx15, './movie/tpls/footer.wxml'];else __wxAppCode__['movie/tpls/footer.wxml'] = $gwx15( './movie/tpls/footer.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/env-config/default.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={host:{wx:"https://iwx.maoyan.com",api:"https://api.maoyan.com",fans:"https://api.maoyan.com/media/fans",bargain:"https://bargain-movie.maoyan.com",bs:"https://static.meituan.net/bs/myfe/wxapp/file",ad:"https://ad.maoyan.com",coupon:"https://api.maoyan.com/market",canaryredirect:"https://m.maoyan.com",showNew:"https://wx.maoyan.com/maoyansh/api/mobile",yanchu:"https://yanchu.maoyan.com/api/mobile",yoda:"https://verify.meituan.com",purchase:"https://purchase-movie.maoyan.com",asgardredirect:"https://m.maoyan.com",wxappci:"https://wxappci.maoyan.info",canary:"https://m.maoyan.com",promotion:"https://promotion-movie.maoyan.com"}};
},{isPage:false,isComponent:false,currentFile:'movie/env-config/default.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/env-config/development.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={host:{wx:"http://wx.st.maoyan.com",api:"http://api.be.movie.st.sankuai.com/api",bargain:"https://bargain-movie.maoyan.com"}};
},{isPage:false,isComponent:false,currentFile:'movie/env-config/development.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/env-config/production.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'movie/env-config/production.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/env-config/staging.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={host:{wx:"http://iwx.st.maoyan.team",api:"http://api.be.movie.st.sankuai.com/api",fans:"http://api.be.movie.st.sankuai.com/api/media/fans",bargain:"http://bargain.movie.st.sankuai.com",ad:"http://ad.movie.st.sankuai.com",coupon:"http://api.be.movie.st.sankuai.com/market/api",canaryredirect:"http://canary.st.sankuai.com:8417",yoda:"http://verify.inf.st.meituan.com",purchase:"http://purchase.movie.st.sankuai.com",asgardredirect:"https://canary.movie.st.maoyan.com",canary:"https://canary.movie.st.maoyan.com",promotion:"https://promotion.movie.st.sankuai.com"}};
},{isPage:false,isComponent:false,currentFile:'movie/env-config/staging.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/env-config/test.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={host:{wx:"http://iwx.test.maoyan.team",api:"http://api.be.avatar.movie.test.sankuai.com/api",fans:"http://api.be.avatar.movie.test.sankuai.com/api/media/fans",bargain:"http://bargain.movie.test.sankuai.com",showNew:"http://show.movie.test.sankuai.com/api/mobile",yanchu:"http://show.test.maoyan.com/api/mobile",yoda:"http://verify.inf.test.meituan.com",purchase:"http://purchase.movie.test.sankuai.com",asgardredirect:"https://canary.movie.test.maoyan.com",canary:"https://canary.movie.test.maoyan.com",promotion:"https://promotion.movie.test.sankuai.com"}};
},{isPage:false,isComponent:false,currentFile:'movie/env-config/test.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/pages/home/_movie-cinema.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),i=require("../../scripts/global.js"),a=require("../../scripts/utils.js");module.exports={init:function(t){return this.page=t||i.page(),this.data=t.data=t.data||{},this.data.mCinemas=[],this.data.mPaging={hasMore:!0,limit:12,offset:0},this.page.mOnReachBottom=this.onReachBottom.bind(this),this.page.onScrollMovie=this.onScrollMovie.bind(this),this.data.mRequesting=!1,this.statsReportMap={},this},render:function(){var t=this;return i.$location&&i.$location.city?new Promise((function(e,a){var n=[];function s(t){n.push(t),2===n.length&&a(t)}i.user().catch((function(){})).then((function(){t.mFetchMovies().then(e).catch(s),t.mFetchCinemas().then(e).catch(s)}))})):(this.page.metricsFMP({mDisabledCityPage:!0}),Promise.reject(Error("disabled_city")))},mFetchMovies:function(){var t=this;return i.request().get("/mmdb/movie/v2/list/hot.json").query({limit:100,offset:0,ct:i.$location.city.nm}).host("api").end().then((function(t){return t.body.data.hot})).then((function(t){return t.map((function(t){t.ver&&(t.movie3d=t.ver.match(/3D/i),t.movieImax=t.ver.match(/imax/i));var e=t.sc&&t.sc.toFixed(1),a="暂无评分";return t.globalReleased?e&&(a=e+"分"):e?a=e+"分":t.wish&&(a=t.wish+"人想看"),t.rating=a,t.img&&(t.imageSrc=i.img(t.img,174,243)),t}))})).then((function(e){t.page.metricsFMP({mMovies:e},(function(){t.reportMovies()}))}))},mFetchCinemas:function(){var a=this,n=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(!this.data.mPaging.hasMore||this.data.mRequesting)return Promise.reject();this.data.mRequesting=!0,n?this.data.mPaging.offset+=this.data.mPaging.limit:this.data.mPaging.offset=0;var s=i.$location,o=i.$user,r=t({cityId:s.city.id,limit:this.data.mPaging.limit,offset:this.data.mPaging.offset,channelId:i.channelId,userid:o.userId,utm_term:7.5,client:"iphone",needGroupPrice:0},this.data.selectedItems);return s&&s.longitude&&(r.lng=s.longitude,r.lat=s.latitude),i.request().get("/mmcs/cinema/v1/select/cinemas.json").query(r).header("token",o.token).host("api").ta().end().then((function(t){return t.body.data})).then((function(t){e.stopPullDownRefresh(),a.data.mCinemas.length;var i=a.mFormatCinemas(t.cinemas);a.page.metricsFMP({mCinemas:n?a.data.mCinemas.concat(i):i,mPaging:t.paging,mRequesting:!1})})).catch((function(t){a.data.mRequesting=!1,a.data.mCinemas&&0!==a.data.mCinemas.length&&a.page.handleError(t)}))},mFormatCinemas:function(t){var e=i.$location;return t.map((function(t){return t.showPrice=+t.sellPrice,e.locationCity&&e.city.id===e.locationCity.id?parseFloat(t.distance)<1&&(t.distance=1e3*parseFloat(t.distance)+"m"):delete t.distance,"满赠卡"===t.tag.vipTag&&(t.tag.vipTag=""),"会员卡"===t.tag.vipTag&&(t.tag.vipTag="折扣卡"),t}))},getSelectCinemas:function(){this.data.mPaging={hasMore:!0,limit:12,offset:0},this.mFetchCinemas()},onReachBottom:function(){this.data&&this.data.mCinemas.length&&(e.showNavigationBarLoading(),this.mFetchCinemas(!0).then(e.hideNavigationBarLoading,e.hideNavigationBarLoading))},reportMovies:function(){var t=this;e.createSelectorQuery().select("#movie-scroll").boundingClientRect((function(i){if(i){var a=i.width;e.createSelectorQuery().selectAll(".mt-movie-item").boundingClientRect((function(e){e&&e.forEach((function(e,i){if(e.left>0&&e.left<a){var n=e.dataset,s=n.view_bid,o=n.val_lab;!t.statsReportMap[i]&&s&&(t.statsReportMap[i]=!0,t.page.stats("view",s,o))}}))})).exec()}})).exec()},onScrollMovie:a.throttle((function(){this.reportMovies()}),100)};
},{isPage:false,isComponent:false,currentFile:'movie/pages/home/_movie-cinema.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/pages/order/_price-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../scripts/tpl.js");module.exports=e.extends({key:"PriceDetail",data:{},render:function(e){this.setData(e)}});
},{isPage:false,isComponent:false,currentFile:'movie/pages/order/_price-detail.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/pages/order/_seats-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../scripts/tpl.js");function a(t){return"[object Object]"===Object.prototype.toString.call(t)}module.exports=t.extends({key:"seatsInfo",data:{},render:function(t){var e,c;e=a(t)&&t.seats?t.sectionSeats:t,a(e)&&(e=[e]),c=e[0].hallName||t.hallName,e.forEach((function(a){a.hallName=a.hallName||t.hallName,a.key="".concat(a.sectionName,"-").concat(a.count),a.list=a.list.map((function(t){var a=t.rowId,e=t.columnId;return t.key="".concat(a,"_").concat(e),t.seatName="".concat(a,"排").concat(e,"座"),t}))})),this.setData({seats:e,hallName:c})}});
},{isPage:false,isComponent:false,currentFile:'movie/pages/order/_seats-info.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/pages/order/_snack-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e};function a(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var n=require("../../scripts/tpl.js"),i=require("../../scripts/global.js");module.exports=n.extends({key:"SnackList",data:{snackList:[],selectedMap:{},selectedVoucher:[],showAllSnackList:!0},constructor:function(e){var t=e.cinemaId,a=e.channelId,i=e.token,r=e.orderId;n.apply(this,arguments),this.opts={cinemaId:t,channelId:a,token:i,orderId:r}},bindEvent:function(){this.page.onDealPlus=this.onDealPlus.bind(this),this.page.onDealMinus=this.onDealMinus.bind(this),this.page.onTapShowAllSnackList=this.onTapShowAllSnackList.bind(this)},onDealPlus:function(e){var n=e.target.dataset,i=n.id,r=n.val_bid,s=t({},this.data.selectedMap,a({},i,(this.data.selectedMap[i]||0)+1));this.page.stats(r),this.calPrice(s)},onDealMinus:function(e){var n=e.target.dataset.id,i=this.data.selectedMap[n]||0;if(!(i<=0)){var r=t({},this.data.selectedMap,a({},n,i-1));this.calPrice(r)}},onTapShowAllSnackList:function(e){var t=e.target.dataset.val_bid;this.page.stats(t),this.setData({showAllSnackList:!0,snackList:this.data.allSnackList})},getDealList:function(e){e=e||this.data.selectedMap;var t=this.data.snackList,a=[];return t.forEach((function(t){var n=e[t.dealId];if(n){var i=t.dealId,r=t.promotionId,s=t.price;a.push({dealId:i,promotionId:r,price:s,quantity:n})}})),a},getPriceItems:function(){return this.data.priceItems||[]},getPrice:function(){return Number(this.data.allNeedPay||0)},getAvailableList:function(){var e=this,t=this.data.priceCells,a=t&&t[0]&&t[0].availableList||[];return a.forEach((function(t){e.data.selectedVoucher.filter((function(e){return e.code===t.code})).length?t.selected=1:t.selected=0})),a},getSelectedVoucherList:function(){return this.data.selectedVoucher},selectVoucher:function(e){var t=this.getAvailableList().filter((function(t){return t.code===e}))[0];if(t)if(t.showUseful||!t.unUsefulReason){var a=this.data.selectedVoucher||[];if(!a.filter((function(t){return t.code===e}))[0]){var n=[].concat(function(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}(a),[t]);return this.calPrice(this.data.selectedMap,n)}}else this.page.toast(t.unUsefulReason)},unSelectVoucher:function(e){var t=this.data.selectedVoucher,a=t.filter((function(t){return t.code!==e}));if(t.length!==a.length)return this.calPrice(this.data.selectedMap,a)},calPrice:function(t,a){var n=this,r=this.getDealList(t),s=this.opts,o=s.channelId,c=s.cinemaId,l=s.orderId,d=i.$user.userId,u=!a;return a=a||this.data.selectedVoucher,e.showToast({title:"正在请求数据",icon:"loading",mask:!0}),i.request().post("/gprice/moviecalculateVerOne.json").header({token:this.opts.token}).query({uuid:i.$uuid}).send({userid:d,dealList:r,channelId:o,cinemaId:c,movieOrderId:l,voucherList:a.map((function(e){return{code:e.code,source:e.source,value:e.value}})),needRecommend:u}).host("api").ta().end().then((function(e){var t=e.body,a=t.success,n=t.errMsg,i=t.errCode,r=t.data;return a?{data:r}:{error:{message:n,code:i}}})).then((function(e){var i=e.error,s=e.data;if(i)return n.page.toast(i.message);var o=s.allNeedPay,c=s.priceItems,l=s.priceCells,d=l[0],u=d.chosenVoucher,h=d.voucherToast;h&&n.page.toast(h),a=u.map((function(e){return n.getAvailableList().filter((function(t){return t.code===e.code}))[0]})),n.emit("priceChange",r),n.setData({selectedMap:t,selectedVoucher:a,allNeedPay:o,priceItems:c,priceCells:l,isShowAllNeedPay:!!c.length})})).then((function(t){return e.hideToast(),t})).catch((function(t){throw e.hideToast(),t}))},fetch:function(){return i.request().get("/goods/queryDealList.json").header({token:this.opts.token}).query({cinemaId:this.opts.cinemaId,channelId:this.opts.channelId,channel:"10",movieOrderId:this.opts.orderId}).host("api").ta().end().then((function(e){return e.body.data}))},render:function(){var e=this;return this.fetch().then((function(t){var a={1:"单人",2:"双人",3:"三人"};t.snackList&&(t.snackList.forEach((function(e){e.imageUrl=i.img(e.imageUrl,190,190),e.personTag=a[""+e.recommendPersonNum]||"多人",e.titleTag=e.titleTag?e.titleTag:e.personTag,e.promotionPrice=e.promotionPrice.toString().replace(/¥|￥/,""),e.value=e.value.toString().replace(/¥|￥/,""),e.unionPromotionTag&&(e.unionPromotionTag=e.unionPromotionTag.replace(/{|}/g,""))})),t.allSnackList=t.snackList,t.snackList.length>5&&(t.snackList=t.snackList.slice(0,5),t.showAllSnackList=!1,e.page.stats("b_mlzup0ob"))),e.setData(t)}))}});
},{isPage:false,isComponent:false,currentFile:'movie/pages/order/_snack-list.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/action-sheet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),e=require("./api-config.js"),n=e.setApiEnv,i=e.getApiEnv,c=require("./user.js"),o=[];module.exports={getActionSheet:function(){return(o=[{desc:"扫一扫",action:function(){t.scanCode({success:function(e){var n=e.result;n.startsWith("wxpage://")&&(n=n.substr("wxpage://".length),t.reLaunch({url:n}))},fail:function(){t.showToast({title:"扫码失败"})}})}},{get desc(){return"".concat("test"===i()?">> ":"","切换到test环境")},action:function(){n("test")}},{get desc(){return"".concat("staging"===i()?">> ":"","切换到staging环境")},action:function(){n("staging")}},{get desc(){return"".concat("prod"===i()?">> ":"","切换到prod环境")},action:function(){n("prod")}},{desc:"清除登录信息",action:c.logout},{desc:"打开debug面板",action:function(){getApp().goto("/pages/debug/index")}}]).map((function(t){return t.desc}))},invokeAction:function(t){o[t].action()}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/action-sheet.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/advert.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),n=require("./utils.js"),t=require("./global.js"),o={fetch:function(o,i){var s=t.$location||{},r=s.city,a=void 0===r?{}:r,u=s.locationCity,l=void 0===u?{}:u,c=e({ci:a.id,gpsCi:l.id,clientType:"wechat_small_program",channelId:t.channelId||1,version_name:"",userid:t.$user&&t.$user.userId,uuid:t.$uuid,phoneModel:t.$systemInfo?t.$systemInfo.model:"unkown",net:n.mytAdjustNetworkType(t.$networkType),os:t.$systemInfo&&t.$systemInfo.system&&t.$systemInfo.system.split(" ")[0].toLocaleLowerCase()||"unknown"},o);return t.request().get("/proxy/api/position/detail").header({"content-type":"application/json","x-host":"http://ad-admin.movie.vip.sankuai.com"}).query(c).end().then((function(e){var n=e.body.data;return(n=n[0]&&n[0].config||[]).forEach((function(e){e.link&&e.link.includes("wxapp://")&&(e.link=e.link.replace("wxapp://","/"))})),n})).then((function(e){"function"==typeof i&&i(e&&e.length?e:[])}))}};module.exports=o;
},{isPage:false,isComponent:false,currentFile:'movie/scripts/advert.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/api-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../env-config/default.js"),r=require("../env-config/development.js"),t=require("../env-config/test.js"),n=require("../env-config/staging.js"),o=require("../env-config/production.js"),i="prod";function s(e,r){var t={};for(var n in Object.assign(t,e),r)t[n]&&t[n].constructor===Object&&r[n]&&r[n].constructor===Object?t[n]=s(t[n],r[n]):t[n]=r[n];return t}function c(){return i}var u={development:s(e,r),test:s(e,t),staging:s(e,n),prod:s(e,o)};module.exports={get host(){return e="host",(u[c()]||{})[e];var e},getApiEnv:c,setApiEnv:function(e){i=e}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/api-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/createPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0});var e,r=require("./mixins.js"),n=(e=r)&&e.__esModule?e:{default:e};function t(e){if(Array.isArray(e)){for(var r=0,n=Array(e.length);r<e.length;r++)n[r]=e[r];return n}return Array.from(e)}function o(){for(var e=arguments.length,r=Array(e),n=0;n<e;n++)r[n]=arguments[n];if(0===r.length)return function(e){return e};if(1===r.length)return r[0];var t=r[r.length-1],o=r.slice(0,-1);return function(){return o.reduceRight((function(e,r){return r(e)}),t.apply(void 0,arguments))}}var u=["onLoad","onReady","onShow","onHide","onUnload","onPullDownRefresh","onReachBottom","onShareAppMessage"];exports.default=function(e){var r=e.mixinMethods;return e=function(e,r){return Object.keys(e).forEach((function(n){if(u.includes(n)){var i=e[n];"function"==typeof r[n]&&i.push(r[n]),r[n]=function(){var e=this;o.apply(void 0,t(i.reverse().map((function(r){return r.bind(e)})))).apply(void 0,arguments)}}else null==r[n]&&(r[n]=e[n])})),r}(Object.assign(n.default,r),e)};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/createPage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/date2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof"),e="function"==typeof Symbol&&"symbol"===t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)};function s(t){if(!(this instanceof s))return new s(t);switch(t instanceof Date&&(this.date=t),void 0===t?"undefined":e(t)){case"string":this.date=this.parse(t);break;case"object":this.date=this.create(t);break;default:this.date=new Date(t+60*((new Date).getTimezoneOffset()+480)*1e3)}}s.prototype.parse=function(t){var e={},s={fullYear:1,year:2,month:3,date:4,time:5,hour:6,minute:7,second:8},r=/((\d{4})-(\d{2})-(\d{2}))?\s?((\d{2}):(\d{2}):(\d{2}))?/.exec(t);for(var o in s)r[s[o]]&&(e[o]=r[s[o]]);return this.create(e)},s.prototype.create=function(t){var e=+t.year,s=+t.month-1,r=+t.date,o=+t.hour,n=+t.minute,a=+t.second,i=new Date(0);return e&&i.setYear(e),s&&i.setMonth(s),r&&i.setDate(r),o&&i.setHours(o),n&&i.setMinutes(n),a&&i.setSeconds(a),i},s.prototype.toString=function(t){if(void 0===t)return this.date.toString();var e,s,r,o,n=this,a={"M+":this.date.getMonth()+1,"d+":this.date.getDate(),"h+":this.date.getHours()%12==0?12:this.date.getHours()%12,"H+":this.date.getHours(),"m+":this.date.getMinutes(),"s+":this.date.getSeconds(),"q+":Math.floor((this.date.getMonth()+3)/3),S:this.date.getMilliseconds(),E:(e=new Date,s=n.date.getDay(),r=Math.floor((new Date(+n.date).setHours(0,0,0,0)-e.setHours(0,0,0,0))/864e5),o=["周日","周一","周二","周三","周四","周五","周六"],["今天"][r]||(0===s||6===s)&&o[s]||["","明天","后天"][r]||o[s]||"")};for(var i in/(y+)/.test(t)&&(t=t.replace(RegExp.$1,(this.date.getFullYear()+"").substr(4-RegExp.$1.length))),a)new RegExp("("+i+")").test(t)&&(t=t.replace(RegExp.$1,1==RegExp.$1.length?a[i]:("00"+a[i]).substr((""+a[i]).length)));return t},module.exports=s;
},{isPage:false,isComponent:false,currentFile:'movie/scripts/date2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/event.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={on:function(t,e){var n=this._events[t]||[];return n.push(e),this._events[t]=n,this},off:function(t,e){if(!t&&!e)return this._events={},this;if(!e)return delete this._events[t],this;var n=this._events[t];return n&&(this._events[t]=n.filter((function(t){return t!==e}))),this},emit:function(t){for(var e=arguments.length,n=Array(e>1?e-1:0),i=1;i<e;i++)n[i-1]=arguments[i];var r=this._events[t]||[];r.forEach((function(t){t.apply(void 0,n)}))},attach:function(t){for(var e=["_events","on","off","emit"],n=0;n<e.length;n++){var i=e[n];if(t[i])throw Error("event attach fail, attr '"+i+"' exist")}t._events={},t.on=this.on,t.off=this.off,t.emit=this.emit}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/event.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/global.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/objectSpread2"),n=require("../../@babel/runtime/helpers/typeof"),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),i="function"==typeof Symbol&&"symbol"===n(Symbol.iterator)?function(e){return n(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":n(e)},o=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e};function s(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var a=require("./stats2.js"),u=require("./api-config.js"),c=require("../../npm/@mtfe/wx-rc-finger/dist/finger.js"),h=require("./mtsi.js"),d=require("./token-auth.js"),f=require("./action-sheet.js");module.exports=(s(e={urlPrefix:"https://wx.maoyan.com",initStats:function(){this.stats=function(e){a({injectFilter:function(e){return!/^(fetch|countDown|onPullDownRefresh|format|getMovie|getShowDates|getCinemas|getShows|getDealList|touchstart|touchend|formSubmit|submitOrder|fill|changeCity|onTouchStartSubmit|movieChange|touchmove|getHotMovie|getSearchHistory|getPhotos|secondsToTime|numberToHumanReadable|getNetworkType|listenNetwork|getTypes|getTicketOrders|getGoodsOrders|getMyCoupons|getMyCards|getWishList|getWatchedMovies|getEgg|applyRefund|doNothing|check|onPageScroll|getKeyword|onBannerChagne|checkSaleTime|getLeftTime|setLeftTime|changeToSale|getParameterByName|getId|initTopBannerViewDot|bannerClickDot|onBannerChange|onScrollView|commonShowDot)/.test(e)}})(e)}},log:function(){},logout:function(){},handleInvalidToken:function(){},loading:function(e){return e?r.showToast({title:"数据加载中",icon:"loading",duration:1e4}):r.hideToast(),this},goto:function(e){if(-1===e)r.navigateBack();else{var t=this.pages().length,n=r.navigateTo;t>=10&&(n=r.redirectTo,e=e+(~e.indexOf("?")?"&":"?")+"_redirect=1"),0===e.indexOf("http")&&(e="/index/pages/h5/h5?weburl="+encodeURIComponent(e)),n({url:e})}return this},queryStringify:function(e){return e?Object.keys(e).map((function(t){return t+"="+encodeURIComponent(e[t])})).join("&"):""},pages:function(){return getCurrentPages()},page:function(){var e=this.pages();return e[e.length-1]},title:function(e){return e&&(this.$title=e,r.setNavigationBarTitle({title:e})),this.$title},require:function(e){function t(){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}((function(e){return require("../"+e)})),setMobile:function(){},systemInfo:function(e){if(this.$systemInfo)return e&&e(this.$systemInfo),this.$systemInfo;var t=r.getSystemInfoSync();return t&&t.windowWidth?(this.$systemInfo=t,Promise.resolve(t)):Promise.reject(Error("获取systemInfo信息失败"))},distance:function(e){var t=this.$location,n=t.latitude*Math.PI/180,r=e.lat*Math.PI/180,i=t.longitude*Math.PI/180-e.lng*Math.PI/180,o=12756.274*Math.asin(Math.sqrt(Math.pow(Math.sin((n-r)/2),2)+Math.cos(n)*Math.cos(r)*Math.pow(Math.sin(i/2),2)));return e.distance=Math.round(10*o)/10,e},img:function(e,t,r){if(!e)return e;e=(e=e.replace("/w.h/","/")).split("@")[0];var i=this.$systemInfo?this.$systemInfo.pixelRatio:2;if(void 0===t&&(t={}),"number"==typeof t&&(t={w:t,h:r}),t.w&&(t.w=parseInt(t.w/2*i,10)),t.h&&(t.h=parseInt(t.h/2*i,10)),t=o({l:1,e:1,c:1},t),"object"===n(t))if(e.match("pipi.cn")){e=e.split("?")[0];var s=["/2","/3","/1"];if(e+="?imageView2",e+=t.c?s[2]:s[t.e]||s[2],t.w&&(e+="/w/".concat(t.w)),t.h&&(e+="/h/".concat(t.h)),t.q||t.Q){var a=t.q?"q":"Q";e+={q:"/rq/<Quality>",Q:"/q/<Quality>"}[a].replace(/<Quality>/,t[a])}}else e+="@",e+=Object.keys(t).filter((function(e){return!!t[e]})).map((function(e){return t[e]+e})).join("_");return e},price:function(e){return isNaN(e)?e:Number(Number(e).toFixed(2))},code:function(e){if(!e||!e.length)return e;for(var t=e.length,n=0,r=[];n<t;)r.push(e.slice(n,n+4)),n+=4;return r.join(" ")},noRepeatPromise:function(e){var t=void 0;return function(){function n(){t=null}if(t)return t;(t=e.apply(this,arguments))&&t.then?t.then(n,n):t=null,setInterval((function(){t=null}),1e4)}},wx2promiseify:function(e,t){return t=t||{},new Promise((function(n,r){t.success=n,t.fail=r,e(t)}))},get:function(e){var t=this;if(e){var n=r.getStorageSync("movie-"+e);if(n.expires){if(n.timestamp+1e3*n.expires<new Date)return this.remove(e),"";n=n.value}return n}return((r.getStorageSync("movie_")||{}).keys||[]).reduce((function(e,n){return e[n]=t.get(n),e}),{})},set:function(e,t,n){var i=n&&n.expires,o=r.getStorageSync("movie_")||{};if(o.keys=o.keys||[],null===e)r.clearStorage(),o.keys=[];else{if(!e)return console.error("storage","invalid key "+e),this;-1===o.keys.indexOf(e)&&o.keys.push(e),i&&(t={value:t,expires:i,timestamp:+new Date}),r.setStorageSync("movie-"+e,t)}return o.timestamp=+new Date,r.setStorageSync("movie_",o),this},remove:function(e){var t=r.getStorageSync("movie_");t.keys=t.keys||[];var n=t.keys.indexOf(e);-1!==n&&t.keys.splice(n,1),r.setStorageSync("movie_",t),r.removeStorageSync&&r.removeStorageSync("movie-"+e)},storage:function(e,t){return 2===arguments.length?this.set(e,t):this.get(e)},config:function(e,t){var n=this.get("config");return 2==arguments.length?(n[e]=t,this):n[e]},$requestLimit:4,$requestList:[],request:function(e,s){var a=this,c=this.urlPrefix||"https://wx.maoyan.com";"object"===(void 0===e?"undefined":i(e))&&(s=e.url,e.data,e.header,e=e.method);var f={method:e,url:s,header:{"X-Channel-ID":3e4,"X-Requested-With":"wxapp"},data:{},query:{}},p=function(e,t){return Object.keys(e).forEach((function(r){if(void 0===e[r]&&("TOKEN"===r.toUpperCase()?e[r]="":delete e[r]),"object"===n(e[r])&&"application/json"!==f.header["content-type"])try{e[r]=JSON.stringify(e[r])}catch(e){}f.sign&&t&&"number"==typeof e[r]&&(e[r]+="")})),e},l={ta:function(){var e=d("43e936102090e926",a.$user&&a.$user.token)(f.method,p(f.data,!0)||{});return Object.keys(e).map((function(t){"TOKEN"===t.toUpperCase()&&f.header.token||(f.header[t]=e[t])})),l},host:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"wx";return f.url=u.host[e]+f.url,"wx"!=e&&"api"!=e||(f.header.openId=a.getPropSafely("$user.openId",a,""),f.header.uuid=a.$user.uuid||""),l},config:function(e,t){return 2===arguments.length?(f.options=f.options||{},f.options[e]=t):f.options=e,l},header:function(e,t){return 2===arguments.length?f.header[e]=t:f.header=o({},f.header,e),l},query:function(e,n){return 2===arguments.length?f.query[e]=n:f.query=t(t({},f.query),e),l},send:function(e,t){return 2===arguments.length?f.data[e]=t:f.data=e,l},decrawler:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return h.decrawler.call(l,e,f)},_resend:function(e){return f=e,l.decrawler()},end:function(e){if(f.options&&f.options.key){if(a.$requestingMap=a.$requestingMap||{},a.$requestingMap[f.options.key])return Promise.reject();a.$requestingMap[f.options.key]=!0}var t=new Promise((function(t,n){e||(e=function(e,r){if(e)return n(e);t(r)})}));if(!f.isResend){for(var n in f.header["content-type"]||(f.method&&"GET"!=f.method.toUpperCase()?f.header["content-type"]="application/x-www-form-urlencoded":f.header["content-type"]="multipart/form-data"),p(f.header),p(f.query,!0),null!==f.query.userid&&"null"!==f.query.userid||delete f.query.userid,p(f.data,!0),f.query)f.url+=(~f.url.indexOf("?")?"&":"?")+[encodeURIComponent(n),encodeURIComponent(f.query[n])].join("=");-1===f.url.indexOf("http")&&(f.url=c+f.url)}return f.timestamp=+new Date,f.complete=function(t){var n=a.$requestList.indexOf(f);for(a.$requestList.splice(n,1),n=0;n<a.$requestList.length;n++){var i=a.$requestList[n];if("panding"===i.status){r.request(i),delete i.status;break}}t.statusCode=t.statusCode||0;var o=null;if(~t.errMsg.indexOf("request:fail")&&((o=new Error(t.errMsg)).name="Network Error",o.type=1,o.errType="networkError",o.res=t),~t.errMsg.indexOf("request:ok")){var s=parseInt(t.statusCode/100,10);if(~[4,5].indexOf(s))(o=new Error(t.errMsg)).name="Server Error",o.type=2,o.errType="serverError",o.res=t;else if(t.data&&t.data.error)(o=new Error(t.data.error.message)).name="Internal Error",o.type=3,o.errType="otherError",o.res=t,401===t.data.error.code&&(a.logout(),a.handleInvalidToken());else{var u=a.page();u&&u.hideErrorPage&&u.hideErrorPage()}}f.options&&(f.options.loading&&r.hideToast(),f.options.barLoading&&r.hideNavigationBarLoading());var c={request:f,timestamp:+new Date,header:t.header,body:t.data,statusCode:parseInt(t.statusCode)};e&&e(o,c),f.options&&f.options.key&&setTimeout((function(){delete a.$requestingMap[f.options.key]}),100),r.stopPullDownRefresh()},f.options&&(f.options.loading&&r.showToast({icon:"loading",title:"加载中...",duration:1e4}),f.options.barLoading&&r.showNavigationBarLoading()),a.$requestList.push(f),a.$requestList.length>a.$requestLimit?f.status="panding":r.request(f),a.$requests=a.$requests||[],a.$requests>100&&a.$requests.clear(),a.$requests.push(f),t}};return"get post put delete".split(" ").forEach((function(e){l[e]=function(t){return f.url=f.url||t,f.method=(f.method||e).toUpperCase(),l}})),l},getCity:function(e){return Promise.all([this.getCitys(),this.request().get("/hostproxy/locate/v1/addr/latlng/"+[e.latitude,e.longitude].join(",")).header("x-host","http://apimobile.vip.sankuai.com").end().then((function(e){return e.body.data}))]).then((function(e){var t=e[0].nameMap,n=e[1].city,r=t[n];if(!r)throw new Error("定位城市不在服务范围中："+n);return{id:r.id,nm:n}}))},getCitys:function(){var e=this,t=this.$citys||this.get("citys");return(t?Promise.resolve(t):this.request().get("/wxapi/dianying/cities.json").end().then((function(t){var n=t.body.cts;return e.$citys=n,e.set("citys",n,{expires:604800}),n}))).then((function(e){for(var t={},n={},r={},i=65;i<=90;i++)r[String.fromCharCode(i)]=[];for(var o=0,s=e.length;o<s;o++){var a=e[o];t[a.nm]=a,n[a.id]=a,r[a.py[0].toUpperCase()].push(a)}return Object.keys(r).forEach((function(e){r[e].length||delete r[e]})),{nameMap:t,idMap:n,letterMap:r}}))},user:function(){var e=this;return this.init().then((function(){return e.user()}))},deviceInfoByQQ:function(e){return e&&"object"===(void 0===e?"undefined":i(e))&&(e=JSON.stringify(e)),JSON.stringify({identityInfo:{appid:this.appId,openid:this.$user?this.$user.openId:""},user_type:"wx",wechatRiskParams:e})},collectFormId:function(e,t){this.$user.openId&&this.request().post("/hostproxy/wxapp/formId").header({"content-type":"application/json","x-host":"https://wx.maoyan.com"}).send({appId:this.appId,openId:this.$user.openId,formId:e,count:t}).end()},getPropSafely:function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:null,r=e.split(".");return r.reduce((function(e,t){return e&&e[t]?e[t]:n}),t)},getFingerprint:function(e){c.g((function(t){return e(t)}))},showDebugActions:function(){var e=this;r.showActionSheet({itemList:f.getActionSheet(),success:function(t){f.invokeAction(t.tapIndex),e.isActionSheetActive=!1},fail:function(){e.isActionSheetActive=!1}})}},"queryStringify",(function(e){return e?Object.keys(e).map((function(t){return t+"="+(e[t]?encodeURIComponent(e[t]):"")})).join("&"):""})),s(e,"shareParams",(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t={utm_source:"share_mt_weapp"};return t=o({},t,e),this.queryStringify(t)})),e);
},{isPage:false,isComponent:false,currentFile:'movie/scripts/global.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/inherits.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(t,o,r){var n=void 0;function c(){}return r=r||{},n=(o=o||{}).hasOwnProperty("constructor")&&"function"==typeof o.constructor?o.constructor:function(){for(var o=arguments.length,r=Array(o),n=0;n<o;n++)r[n]=arguments[n];t.apply.apply(t,[this].concat(r))},Object.assign(n,t,r),c.prototype=t.prototype,n.prototype=new c,Object.assign(n.prototype,o),n.prototype.constructor=n,n};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/inherits.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/location.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),o=require("./global.js"),i=require("./utils.js").wxToPromise,e={getLocation:function(e){var a=this;return new Date-(this.lastLocationTime||0)<5e3?this.locationPromise:o.$location&&o.$location.latitude&&!e?Promise.resolve(o.$location):(this.lastLocationTime=+new Date,this.locationPromise=i(t.getLocation,"mtPrivacyLocation").then((function(t){return a.emit("geo-location",t),o.$location=o.$location||{},o.$location.latitude=t.latitude,o.$location.longitude=t.longitude,o.$location.speed=t.speed,o.$location.accuracy=t.accuracy,o.$location})),this.locationPromise)}};require("./event.js").attach(e),module.exports=e;
},{isPage:false,isComponent:false,currentFile:'movie/scripts/location.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/md5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../@babel/runtime/helpers/typeof"),t="function"==typeof Symbol&&"symbol"===n(Symbol.iterator)?function(t){return n(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":n(t)};!function(n){function r(n,t){var r=(65535&n)+(65535&t);return(n>>16)+(t>>16)+(r>>16)<<16|65535&r}function e(n,t,e,o,u,f){return r((c=r(r(t,n),r(o,f)))<<(i=u)|c>>>32-i,e);var c,i}function o(n,t,r,o,u,f,c){return e(t&r|~t&o,n,t,u,f,c)}function u(n,t,r,o,u,f,c){return e(t&o|r&~o,n,t,u,f,c)}function f(n,t,r,o,u,f,c){return e(t^r^o,n,t,u,f,c)}function c(n,t,r,o,u,f,c){return e(r^(t|~o),n,t,u,f,c)}function i(n,t){var e,i,a,l,d;n[t>>5]|=128<<t%32,n[14+(t+64>>>9<<4)]=t;var h=1732584193,m=-271733879,v=-1732584194,y=271733878;for(e=0;e<n.length;e+=16)i=h,a=m,l=v,d=y,h=o(h,m,v,y,n[e],7,-680876936),y=o(y,h,m,v,n[e+1],12,-389564586),v=o(v,y,h,m,n[e+2],17,606105819),m=o(m,v,y,h,n[e+3],22,-1044525330),h=o(h,m,v,y,n[e+4],7,-176418897),y=o(y,h,m,v,n[e+5],12,1200080426),v=o(v,y,h,m,n[e+6],17,-1473231341),m=o(m,v,y,h,n[e+7],22,-45705983),h=o(h,m,v,y,n[e+8],7,1770035416),y=o(y,h,m,v,n[e+9],12,-1958414417),v=o(v,y,h,m,n[e+10],17,-42063),m=o(m,v,y,h,n[e+11],22,-1990404162),h=o(h,m,v,y,n[e+12],7,1804603682),y=o(y,h,m,v,n[e+13],12,-40341101),v=o(v,y,h,m,n[e+14],17,-1502002290),h=u(h,m=o(m,v,y,h,n[e+15],22,1236535329),v,y,n[e+1],5,-165796510),y=u(y,h,m,v,n[e+6],9,-1069501632),v=u(v,y,h,m,n[e+11],14,643717713),m=u(m,v,y,h,n[e],20,-373897302),h=u(h,m,v,y,n[e+5],5,-701558691),y=u(y,h,m,v,n[e+10],9,38016083),v=u(v,y,h,m,n[e+15],14,-660478335),m=u(m,v,y,h,n[e+4],20,-405537848),h=u(h,m,v,y,n[e+9],5,568446438),y=u(y,h,m,v,n[e+14],9,-1019803690),v=u(v,y,h,m,n[e+3],14,-187363961),m=u(m,v,y,h,n[e+8],20,1163531501),h=u(h,m,v,y,n[e+13],5,-1444681467),y=u(y,h,m,v,n[e+2],9,-51403784),v=u(v,y,h,m,n[e+7],14,1735328473),h=f(h,m=u(m,v,y,h,n[e+12],20,-1926607734),v,y,n[e+5],4,-378558),y=f(y,h,m,v,n[e+8],11,-2022574463),v=f(v,y,h,m,n[e+11],16,1839030562),m=f(m,v,y,h,n[e+14],23,-35309556),h=f(h,m,v,y,n[e+1],4,-1530992060),y=f(y,h,m,v,n[e+4],11,1272893353),v=f(v,y,h,m,n[e+7],16,-155497632),m=f(m,v,y,h,n[e+10],23,-1094730640),h=f(h,m,v,y,n[e+13],4,681279174),y=f(y,h,m,v,n[e],11,-358537222),v=f(v,y,h,m,n[e+3],16,-722521979),m=f(m,v,y,h,n[e+6],23,76029189),h=f(h,m,v,y,n[e+9],4,-640364487),y=f(y,h,m,v,n[e+12],11,-421815835),v=f(v,y,h,m,n[e+15],16,530742520),h=c(h,m=f(m,v,y,h,n[e+2],23,-995338651),v,y,n[e],6,-198630844),y=c(y,h,m,v,n[e+7],10,1126891415),v=c(v,y,h,m,n[e+14],15,-1416354905),m=c(m,v,y,h,n[e+5],21,-57434055),h=c(h,m,v,y,n[e+12],6,1700485571),y=c(y,h,m,v,n[e+3],10,-1894986606),v=c(v,y,h,m,n[e+10],15,-1051523),m=c(m,v,y,h,n[e+1],21,-2054922799),h=c(h,m,v,y,n[e+8],6,1873313359),y=c(y,h,m,v,n[e+15],10,-30611744),v=c(v,y,h,m,n[e+6],15,-1560198380),m=c(m,v,y,h,n[e+13],21,1309151649),h=c(h,m,v,y,n[e+4],6,-145523070),y=c(y,h,m,v,n[e+11],10,-1120210379),v=c(v,y,h,m,n[e+2],15,718787259),m=c(m,v,y,h,n[e+9],21,-343485551),h=r(h,i),m=r(m,a),v=r(v,l),y=r(y,d);return[h,m,v,y]}function a(n){var t,r="",e=32*n.length;for(t=0;t<e;t+=8)r+=String.fromCharCode(n[t>>5]>>>t%32&255);return r}function l(n){var t,r=[];for(r[(n.length>>2)-1]=void 0,t=0;t<r.length;t+=1)r[t]=0;var e=8*n.length;for(t=0;t<e;t+=8)r[t>>5]|=(255&n.charCodeAt(t/8))<<t%32;return r}function d(n){var t,r,e="";for(r=0;r<n.length;r+=1)t=n.charCodeAt(r),e+="0123456789abcdef".charAt(t>>>4&15)+"0123456789abcdef".charAt(15&t);return e}function h(n){return unescape(encodeURIComponent(n))}function m(n){return function(n){return a(i(l(n),8*n.length))}(h(n))}function v(n,t){return function(n,t){var r,e,o=l(n),u=[],f=[];for(u[15]=f[15]=void 0,o.length>16&&(o=i(o,8*n.length)),r=0;r<16;r+=1)u[r]=909522486^o[r],f[r]=1549556828^o[r];return e=i(u.concat(l(t)),512+8*t.length),a(i(f.concat(e),640))}(h(n),h(t))}function y(n,t,r){return t?r?v(t,n):d(v(t,n)):r?m(n):d(m(n))}"function"==typeof define&&define.amd?define((function(){return y})):"object"===("undefined"==typeof module?"undefined":t(module))&&module.exports?module.exports=y:n.md5=y}(void 0);
},{isPage:false,isComponent:false,currentFile:'movie/scripts/md5.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/mixins.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),r=require("./global.js");module.exports={toast:function(t,r,e){var o=this;return this.setData({toast:t}),clearTimeout(this._toastTimer),this._toastTimer=setTimeout((function(){o.setData({toast:""}),e&&e()}),r||2500),this},loading:function(r){return!arguments.length||r?t.showToast({title:"数据加载中",icon:"loading",duration:1e4}):t.hideToast(),this},handleError:function(e,o){if(console.error(e),"boolean"==typeof e||"page"==e){var s=o;o=e,e=s}return this.loading(null),e instanceof Error?4==e.type||3==e.type?this.toast(e.message):o?this.onPullDownRefresh?this.showErrorPage(e.errType):(this.showErrorToast(e.errType),setTimeout((function(){t.navigateBack()}),3e3)):e.errType&&this.showErrorToast(e.errType):this.toast(e),e&&r&&e instanceof Error&&(e.type||this.reportError(e)),this},noError:function(){return this.setData({errPage:!1}),this},showErrorPage:function(t){return this.setData({networkError:{errPage:!0,err_title:"数据获取失败",err_content:"请检查网络后刷新"},serverError:{errPage:!0,err_title:"服务器异常，请稍后再试",err_content:""}}[t]),this},showErrorToast:function(t){var r={networkError:"网络异常, 请稍后再试",serverError:"服务器异常，请稍后再试"};return r[t]&&this.toast(r[t]),this},hideErrorPage:function(){return this.setData({errPage:!1}),this},tapRefresh:function(){return this.loading(!0),this.onPullDownRefresh(),this},onTapNavi:function(t){var e=t.currentTarget.dataset,o=e.url,s=e.needLogin,i=e.val_bid,a=e.val_lab;i&&this.stats&&this.stats(i,a),s?r.user((function(){r.goto(o)})):r.goto(o)},collectFormId:function(t){r.collectFormId(t.detail.formId)},nullFuncButBindStats:function(t){var r=t.currentTarget.dataset,e=r.val_bid,o=r.val_lab;e&&this.stats&&this.stats(e,o)}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/mixins.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t={base:"transition: opacity .2s ease-out; position: fixed; z-index: 100; left: 0; top: 0; background: rgba(33, 33, 33, 0.7);",init:"opacity: 0;",show:"opacity: 1; bottom: 0; right: 0;",hide:"opacity: 0; bottom: 0; right: 0;"};module.exports=function(a,o){var i={current:[],page:"position: absolute; height: 100%;",overlay:[t.base,t.init].join("")},e=function(t,a){var o=this.data.modal;a.base="transition: transform .2s ease-out; position: fixed; z-index: 200; left: 0; right: 0; overflow: hidden; background: #fff;",a.height=a.height||"80%",a.init="bottom: 0; transform: translate(0, 100%); height: 0;",a.show="bottom: 0; transform: translate(0, 0); height: "+a.height+";",a.hide="bottom: 0; transform: translate(0, 100%); height: "+a.height+";",o[t]=[a.base,a.init].join(""),this.setData({modal:o})},n=function(a,o){var i=this.data.modal;i.current.push(a),i["overlay-"+a]=i.overlay=[t.base,t.show].join(""),i["isShow-"+a]=!0,i[a]=[o.base,o.show].join(""),o.noBottom&&(i["overlay-"+a]=i["overlay-"+a].replace("bottom: 0;","")),this.setData({modal:i})},r=function(a,o){var i=this.data.modal;if(i.current&&i.current.length){i["overlay-"+a]=i.overlay=[t.base,t.hide].join(""),i[a]=[o.base,o.hide].join(""),i["isShow-"+a]=!1,this.setData({modal:i});var e=this;setTimeout((function(){var i=e.data.modal;i.current=i.current.filter((function(t){return t!==a})),i["overlay-"+a]=i.overlay=[t.base,t.init].join(""),i[a]=[o.base,o.init].join(""),e.setData({modal:i})}),200)}},s=function(t){var a=this.data.modal;~a.current.indexOf(t)?r.apply(this,arguments):n.apply(this,arguments)};for(var h in a.onTapModalOverlay=function(){var t=this.data.modal.current.slice(-1)[0];t&&a[t].hide()},o)o.hasOwnProperty(h)&&(a[h]={show:n.bind(a,h,o[h]),hide:r.bind(a,h,o[h]),toggle:s.bind(a,h,o[h])},e.call({data:{modal:i},setData:function(){}},h,o[h]));a.setData({modal:i})};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/movie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/slicedToArray"),i=require("./global.js"),e=require("../../npm/@mtfe/mt-weapp-city/index.js").getMarsLocation;i.initStats(),i.init=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=t.needCity,e=void 0===i||i,n=t.needLogin,o=void 0===n||n,s=getApp();return this.initGlobal(),this.user=function(t){function i(){return console.log("fillGlobalUser this",this),this.$user={openId:s.globalData.openId,token:s.globalData.token,userId:s.globalData.userId,isBindMobile:!!s.globalData.token,wxUserInfo:{userInfo:s.globalData.userInfo&&s.globalData.userInfo.userInfo?s.globalData.userInfo.userInfo:{}}},this.$user.token?Promise.resolve(this.$user):Promise.reject(new Error("未登录"))}return console.log("bind this",this),i=i.bind(this),t?new Promise((function(t,e){s.login((function(){i().then(t,e)}))})):i()},o&&this.user(),this.systemInfo(),e?this.initCity():Promise.resolve(!0)},i.initCity=function(){var n=getApp();return Promise.all([n.getCityInfo(),e()]).then((function(e){var n=t(e,2),o=n[0],s=n[1],r=o.id,a=o.name,l=s.latitude,u=s.longitude;i.$location={latitude:l,longitude:u,locationCity:{id:r,nm:a},city:{id:r,nm:a}}}))},i.initGlobal=function(){var t=getApp();this.channelId=3e4,this.wxAppChannelId=2,this.name="美团",this.theme="#F03D37",this.urlPrefix="https://wx.maoyan.com",this.appId="wxde8ac0a21135c07d",this.$uuid=t.globalData.uuid,this.uuid=function(){return Promise.resolve(this.$uuid)}},module.exports=i;
},{isPage:false,isComponent:false,currentFile:'movie/scripts/movie.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/mtsi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),r=!1,t=[],n={platform:20,partner:1,riskLevel:71,optimusCode:10},o={get:"query",post:"send"};function u(u,s){var c=this,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},d=arguments.length>3?arguments[3]:void 0,l=e(e({version:u,uuid:s},n),a);return this[o[d.method.toLowerCase()]](l).header("uuid",s).ta().end().then((function(e){var n=e.body,o=n.code,u=n.customData,s=void 0===u?{requestCode:""}:u;return 406===o&&s.requestCode?(d.isResend=!0,r||i(s.requestCode),new Promise((function(e,r){t.push({req:d,request:c,resolve:e,reject:r})}))):e}))}function i(e){var r=getCurrentPages();r[r.length-1].showCrawlerVerify(e)}module.exports={decrawler:function(){var e=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1?arguments[1]:void 0,n=getApp(),o=n.version,i=n.$user,s=i||{},c=s.uuid;return c?u.call(this,o,c,r,t):n.getUUID().then((function(n){return u.call(e,o,n,r,t)}))},verifySuccess:function(){r=!1,t.forEach((function(e){e.request._resend(e.req).then(e.resolve,e.reject)})),t=[]},cancelVerify:function(){r=!1,t.forEach((function(e){var r=new Error("用户取消爬虫验证");r.reported=!0,r.isCrawlerCancel=!0,e.reject(r)})),t=[]}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/mtsi.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),o=require("./createPage.js"),a=(e=o)&&e.__esModule?e:{default:e};var s=require("./global.js"),n=require("./mtsi.js");function c(e,t){var r=getApp();if(e&&e.message){var i;i=e instanceof Error?e.stack||e.message:"[object Object]"===Object.prototype.toString.call(e)?e:{message:e.message};try{var o=t||{},a=o.level,s=void 0===a?"error":a,n=o.reportNow,c=void 0!==n&&n,l=o.data,d=void 0===l?{}:l,p=Object.prototype.toString.call(d);if("[object String]"===p||"[object Number]"===p)d={data:d};else if("[object Object]"!==p)return;var u=Object.prototype.toString.call(i);if("[object Object]"===u)i.contextData=i.contextData?[i.contextData,d]:d;else{if("[object String]"!==u)return;i=i+"&&"+JSON.stringify(d)}r.owl.error.pushError({sec_category:e.message,content:i,level:s,category:"jsError"},c)}catch(e){console.error(e)}}}function l(e){var t=this;this.setData({showSlideVerify:!0},(function(){var r=getApp().finger;t.Slider=t.selectComponent("#slider"),r?r.then((function(r){r.finger.g((function(r){t.Slider.init({requestCode:e,env:"prod",appletsfp:r})}))})):t.Slider.init({requestCode:e,env:"prod"})})),i.hideToast(),this.loadingChange&&this.loadingChange()}function d(e){1===e.detail.status?n.verifySuccess():this.toast("验证失败，请稍后再试")}module.exports=function(e){s.stats&&s.stats(e),e.data=t(t({},e.data),{},{showSlideVerify:!1});var i=e.onUnload;return e.onUnload=function(e){n.cancelVerify(),i&&i.call(this,e)},e.mixinMethods={reportError:c,showCrawlerVerify:l,sliderVerifyEvent:d},new r((0,a.default)(e))};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/risk.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,n=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=require("./global.js"),o=require("./location.js"),i=require("./utils.js").wxToPromise;exports=module.exports={params:function(i,r){var s=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],u=e||{},a=function(e){u.latitude&&!e.latitude||(u.latitude=e.latitude,u.longitude=e.longitude,u.speed=null!=e.speed?e.speed:-1,u.accuracy=null!=e.accuracy?e.accuracy:-1)};if(t.$location&&t.$location.latitude&&a(t.$location),s&&o.getLocation(!0).then(a),e||(u.networkType="unknow"),n.getNetworkType({success:function(e){u.networkType=e.networkType}}),!e){var c=function(e){u.model=e.model,u.pixelRatio=e.pixelRatio,u.windowWidth=e.windowWidth,u.windowHeight=e.windowHeight,u.language=e.language,u.version=e.version,u.system=e.system,u.platform=e.platform};t.$systemInfo&&t.$systemInfo.model?c(t.$systemInfo):t.systemInfo().then(c),n.onAccelerometerChange((function(e){u.x=e.x,u.y=e.y,u.z=e.z})),n.onCompassChange((function(e){u.direction=e.direction}))}if(i){var l;try{l=i.detail.x+","+i.detail.y}catch(e){}try{l=l||i.touches[0].pageX+","+i.touches[0].pageY}catch(e){}try{l=l||i.touches[0].x+","+i.touches[0].y}catch(e){}null==l&&(l="string"==typeof i?i:JSON.stringify(i)),l&&(u.touchPoint=l)}u.app_name="group",u.user_type="wx",e=u;var p=function(){"function"==typeof r&&(r(u),r=null)},d=function(e){var n=e.userInfo||(e.wxUserInfo?e.wxUserInfo.userInfo:{});u.openid=e.openId,u.nickName=n.nickName,u.gender=n.gender,u.city=n.city,u.province=n.province,u.country=n.country,u.avatarUrl=n.avatarUrl,u.unionId="{{ unionId }}",setTimeout(p,50)};t.$user&&t.$user.openId?d(t.$user):t.user().then(d),setTimeout(p,700)},riskWrapper:function(e){var o=this;return Promise.all([e&&e.noLoginCode?Promise.resolve(""):i(n.login,{timeout:2e3}),new Promise((function(e,n){t.getWxUserInfo().then((function(n){t.$user.userInfo=n.wxUserInfo,o.params(null,e,!1)})).catch((function(){n()}))})),new Promise((function(e){t.getFingerprint(e)}))])},getRisk:function(){var e=getApp(),n=e.$user;return new Promise((function(t){t({clientType:e.$os,version:e.$version,version_name:e.$version,uuid:e.$uuid,openid:n.openId})}))}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/risk.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/stats2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../@babel/runtime/helpers/typeof"),t="function"==typeof Symbol&&"symbol"===r(Symbol.iterator)?function(t){return r(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":r(t)},e=function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return function(r,t){var e=[],a=!0,n=!1,o=void 0;try{for(var i,l=r[Symbol.iterator]();!(a=(i=l.next()).done)&&(e.push(i.value),!t||e.length!==t);a=!0);}catch(r){n=!0,o=r}finally{try{!a&&l.return&&l.return()}finally{if(n)throw o}}return e}(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")};function a(r){if(Array.isArray(r)){for(var t=0,e=Array(r.length);t<r.length;t++)e[t]=r[t];return e}return Array.from(r)}!function(r){var n=require("./location.js");module.exports=function(r){return function(t){!function(r,t){i(t,"stats",(function(r,t,a){var n=e(a,3),o=n[0],i=n[1],l=n[2],u=void 0===l?{}:l,s=n[n.length-1];switch(o){case"appOnload":case"appOnshow":break;case"order":f("order",i,u.orderId||u.order_id,u);break;case"pay":f("pay",i,u.orderId||u.order_id,u);break;case"moduleViewList":f("moduleViewList",i,u,s);break;case"view":f("moduleView",i,u,s);break;default:u=i,f("moduleClick",i=o,u,s)}return t.apply(this,a)})),i(t,"onLoad",(function(r,t,e){this._hasPv=!1,t.apply(this,e)})),i(t,"onShow",(function(r,e,a){f("pageView",t.val_cid||this.route,t.val_val),e.apply(this,a)}));var a=function(e){var a=!o[e]&&"function"==typeof t[e];return r.injectFilter&&(a=a&&r.injectFilter(e)),a};for(var n in t)(t.hasOwnProperty(n)&&a(n)||t[n+"_val_bid"])&&i(t,n,(function(r,e,a){var n=a[0],o=n&&n.currentTarget?n.currentTarget:{dataset:{}};return f("moduleClick",o.dataset&&o.dataset.val_bid||t[r+"_val_bid"]||r,o.dataset&&o.dataset.val_lab||{}),e.apply(this,a)}))}(r,t)}},n.on("geo-location",(function(t){r.resetGeolocation(t.longitude,t.latitude)}));var o={stats:1,fullParamStats:1,data:1,onLoad:1,onReady:1,onShow:1,onHide:1,onPullDownRefresh:1,onUnload:1};function i(r,t,e){var a=r[t]||l;r[t]=function(){var r=[].slice.call(arguments,0);return e.call(this,t,a,r)}}function l(){}function u(r){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var a in e)e.hasOwnProperty(a)&&(r[a]=e[a])}return r}var s=[],c=[];function f(e){for(var a=arguments.length,n=Array(a>1?a-1:0),o=1;o<a;o++)n[o-1]=arguments[o];if(r.get("wxid")){var i=getCurrentPages(),l=i[i.length-1];if("pageView"===e||l._hasPv){var f="pay"===e||"order"===e?2:1,d=n[f]||{};if("object"!==(void 0===d?"undefined":t(d)))try{"string"==typeof d&&(d=d.replace(/(\w+):/g,'"$1":').replace(/'/g,'"')),d=JSON.parse(d)}catch(r){d={}}d.custom=u({},d.custom,{query:l.options,path:l.route}),n[f]=d,r[e].apply(r,n),"pageView"===e&&(l._hasPv=!0,p())}else c.push({type:e,args:n})}else s.push({type:e,args:n})}function p(){for(var r=void 0;r=c.shift();)f.apply(void 0,[r.type].concat(a(r.args)))}}(getApp().lx);
},{isPage:false,isComponent:false,currentFile:'movie/scripts/stats2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/token-auth.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof"),t=require("./md5.js");module.exports=function(r,o,n){return"object"==e(r)&&(o=r.token,n=r.key,r=r.code),function(i,a,u,s){"object"===e(i)&&(a=i.data,u=i.date,s=i.isFilterEmpty,i=i.method),a=a||{},o=o||"",i=(i||"get").toUpperCase(),u=(u||new Date).toGMTString(),"GET"==i&&(a={});var c=Object.keys(a).sort();s&&(c=c.filter((function(e){return a[e]||0===a[e]})));var p=n||Math.random().toString(36).substr(2,8),j=[p,[c.map((function(e){return[e,a[e]].join("=")})).join("&"),o,i,u].join(r),p].join(""),d=t(j.toUpperCase());return{Key:p,Date:u,Token:o,Authorization:d}}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/token-auth.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/tpl.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t},e=require("./inherits.js"),r=require("./event.js");function i(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.key,i=t.page;if(this.key=e||this.key,!this.key)throw Error("key不可为空");this.page=i||getCurrentPages().slice(-1)[0],this.bindEvent&&this.bindEvent(),r.attach(this),this.setData(this.data)}i.prototype={setData:function(e){this.data=t({},this.data,e);var r={};r[this.key]=this.data,this.page.setData(r)}},i.extends=function(t,r){return e(i,t,r)},i.prototype.constructor=i,module.exports=i;
},{isPage:false,isComponent:false,currentFile:'movie/scripts/tpl.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/url.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={getCurrentPageUrl:function(){var r=getCurrentPages();return r[r.length-1].route},getCurrentPageUrlWithArgs:function(){var r=getCurrentPages(),t=r[r.length-1],e=t.route,n=t.options,g=e+"?";for(var u in n){g+=u+"="+n[u]+"&"}return g=g.substring(0,g.length-1)}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/url.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/user.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("./global.js"),e=getApp().accountSDK;n.checkLogin=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=getApp(),i=t.ignoreFail,u=void 0===i||i,r=function(e){var t={};o.globalData.wxUser&&(t=o.globalData.wxUser),e&&(t=e),n.$user={openId:o.globalData.openId,token:o.globalData.token,userId:o.globalData.userId,isBindMobile:!!o.globalData.token,wxUserInfo:{userInfo:t}}};return new Promise((function(n,t){o.login((function(){u?t():e.login().then((function(e){r(),n(e)})).catch((function(){t()}))}))}))},n.getWxUserInfo=function(){return new Promise((function(t,o){var i=n.get("wxuser");i?t(i):e.getAuthInfo().then((function(e){n.set("wxuser",e,{expires:86400}),t(e)})).catch((function(n){o(n)}))}))},n.getUUID=function(){var e=getApp();return n.$uuid?Promise.resolve(n.$uuid):e.getUUID().then((function(n){e.$uuid=n}))};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/user.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/scripts/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=require("./url.js");module.exports={compareVersion:function(e,t){e=e.split("."),t=t.split(".");for(var r=Math.max(e.length,t.length);e.length<r;)e.push("0");for(;t.length<r;)t.push("0");for(var n=0;n<r;n++){var i=parseInt(e[n],10),o=parseInt(t[n],10);if(i>o)return 1;if(i<o)return-1}return 0},parseQuery:function(e){if("string"==typeof e){var t=void 0;return e.split("&").reduce((function(e,r){return e[(t=r.split("="))[0]]=t[1],e}),{})}},stringConcat:function(){return[].join.call(arguments,"")},shortCircuitArray:function(e,t){return e&&e.length?e:t},safeGet:function(e,t,r){return(e=e[(t=Array.isArray(t)?t:t.split("."))[0]])&&t.length>1?this.safeGet(e,t.slice(1),r):void 0===e?r:e},formatDate:function(e,t){var r={"M+":e.getMonth()+1,"d+":e.getDate(),"h+":e.getHours(),"m+":e.getMinutes(),"s+":e.getSeconds(),"q+":Math.floor((e.getMonth()+3)/3),S:e.getMilliseconds()};for(var n in/(y+)/.test(t)&&(t=t.replace(RegExp.$1,(e.getFullYear()+"").substr(4-RegExp.$1.length))),r)new RegExp("("+n+")").test(t)&&(t=t.replace(RegExp.$1,1==RegExp.$1.length?r[n]:("00"+r[n]).substr((""+r[n]).length)));return t},throttle:function(e,t){null!=t&&null!=t||(t=1500);var r=null;return function(){var n=+new Date;(n-r>t||!r)&&(r=n,e.apply(this,arguments))}},forwardShareURL:function(e){var r=getApp();return e=e||t.getCurrentPageUrlWithArgs(),e="pages/movie/index?"+r.shareParams({redirect:"/"+e})},getCityAlter:function(){var e=getApp(),t=this.safeGet(e,"$location.city",null),r=e.get("city-cache");return t||r||{id:0}},formatMovieTime:function(e){var t=Math.floor(e/60),r=e%60;return(t>10?t:"0"+t)+":"+(r>10?r:"0"+r)+":00"},wxToPromise:function(e,t){var r=this,n=null;return"mtPrivacyLocation"===t&&(n={sceneToken:"my-7971c3de003fda14"}),new Promise((function(t,i){e.call(r,{_mt:n,success:function(e){t(e)},fail:function(e){i(e)},complete:function(e){"getLocation:cancel"===e.errMsg&&i(Error(e.errMsg))}})}))},isIphoneX:function(){var t=e.getSystemInfoSync(),r=/iphone\s{0,1}x/gi.test(t.model);return r},isIphone:function(){var t=e.getSystemInfoSync(),r=/iphone/gi.test(t.model);return r},mytAdjustNetworkType:function(e){switch(e){case"wifi":return 1;case"2g":case"3g":case"4g":return 2;default:return 0}}};
},{isPage:false,isComponent:false,currentFile:'movie/scripts/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/tpls/_select-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../scripts/event.js"),t=require("../scripts/global.js");var a={data:{showBgModal:!1,selectItems:{},selectedItems:{brandId:-1,areaId:-1,districtId:-1,lineId:-1,stationId:-1,hallType:-1,serviceId:-1},selectBarItems:[{type:"area",name:"全城",isActive:!1},{type:"brand",name:"品牌",isActive:!1},{type:"feature",name:"特色",isActive:!1}],activeAreaFilter:{type:"district",subType:"areaId",subItems:[]}},resetSelectedItems:function(){this.setData({selectedItems:{brandId:-1,areaId:-1,districtId:-1,lineId:-1,stationId:-1,hallType:-1,serviceId:-1},activeAreaFilter:{type:"district",subType:"areaId",subItems:[]},selectBarItems:[{type:"area",name:"全城",isActive:!1},{type:"brand",name:"品牌",isActive:!1},{type:"feature",name:"特色",isActive:!1}]})},onTapBrandItem:function(e){var t=e.currentTarget.dataset,a=t.id,s=t.name,i=this.data,r=i.selectedItems,c=i.selectBarItems;c[1].name=-1===a?"品牌":s,r.brandId=a,this.setData({selectedItems:r,selectBarItems:c}),this.toggleSelectBar(),this.emit("refreshCinemas",r)},onTapServiceItem:function(e){var t=e.currentTarget.dataset.id,a=this.data.selectedItems;a.serviceId=t,this.setData({selectedItems:a})},onTapHallTypeItem:function(e){var t=e.currentTarget.dataset.id,a=this.data.selectedItems;a.hallType=t,this.setData({selectedItems:a})},resetFeatureItems:function(){var e=this.data.selectedItems;e.serviceId=-1,e.hallType=-1,this.setData({selectedItems:e})},confirmFeatureItems:function(){this.toggleSelectBar(),this.emit("refreshCinemas",this.data.selectedItems)},onTapAreaTitle:function(e){var t=e.target.dataset.type,a=this.data,s=a.activeAreaFilter,i=a.selectItems,r=a.selectedItems;"district"===t?r.areaId:r.stationId;var c="district"===t?r.districtId:r.lineId;s.type=t,s.subType="district"===t?"areaId":"stationId",i[t]&&i[t].subItems.forEach((function(e){e.id==c&&(s.subItems=e.subItems)})),this.setData({activeAreaFilter:s})},onTapFirstLVItems:function(e){var t=e.target.dataset,a=t.id,s=(t.count,t.name),i=this.data,r=i.selectBarItems,c=i.selectItems,n=i.selectedItems,d=i.activeAreaFilter;void 0!==c["".concat(d.type)]&&(c["".concat(d.type)].subItems.forEach((function(e){e.id==a&&(d.subItems=e.subItems||[],d.name=s)})),n["".concat(d.type,"Id")]=a,-1!=a&&d.subItems.length||(n["".concat(d.subType)]=-1,r[0].name=-1===a?"全城":s),this.setData({selectedItems:n,activeAreaFilter:d}),-1!=a&&d.subItems.length||this.confirmFeatureItems())},onTapSecondLVItems:function(e){var t=e.currentTarget.dataset,a=t.id,s=t.name,i=this.data,r=i.selectBarItems,c=i.selectedItems,n=i.activeAreaFilter;"district"===n.type?c.areaId=a:c.stationId=a,r[0].name=-1===a?n.name:s,this.setData({selectedItems:c,selectBarItems:r}),this.confirmFeatureItems()},getSelectItems:function(e,a){var s=this,i=t.$location;return t.request().get("/mmcs/cinema/v1/select/items.json").query({cityId:i.city?i.city.id:1,channelId:t.channelId,movieId:e,showDate:a}).header("token",t.$user.token).host("api").ta().end().then((function(e){var t=e.body.data;return t.line=t.subway,t.hallType&&t.hallType.subItems&&t.hallType.subItems.forEach((function(e){e.nameLength=function(e){if(!e||!e.length)return 0;for(var t=0,a=0,s=e.length;a<s;a++){var i=e.charCodeAt(a);t+=i>=0&&i<=128?1:2}return t}(e.name)})),s.setData({selectItems:t}),t})).catch((function(e){s.reportError(e)}))},onTapSelectBar:function(e){var t=e.currentTarget.dataset.index;this.toggleSelectBar(t)},closeModal:function(){this.toggleSelectBar()},toggleSelectBar:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:-1,t=this.data.selectBarItems.map((function(t,a){return t.isActive=a==e&&!t.isActive,t})),a=!!t.filter((function(e){return e.isActive})).length;this.emit("toggleSelectBar",a),this.setData({selectBarItems:t,showBgModal:a})},doNothing:function(){}};e.attach(a),module.exports=a;
},{isPage:false,isComponent:false,currentFile:'movie/tpls/_select-bar.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/tpls/access-limit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),i=require("../scripts/tpl.js"),e=["正在拼命帮您往里挤，请耐心等待~","哎呀，没挤进去~"];module.exports=i.extends({key:"AccessLimit",data:{showAccessLimitModal:!1,isPending:!0},constructor:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.key,t.page;i.apply(this,arguments)},bindEvent:function(){this.page.onAccessLimitBack=this.onAccessLimitBack.bind(this),this.page.onAccessLimitConfirm=this.onAccessLimitConfirm.bind(this)},onAccessLimitConfirm:function(){this.data.isPending||(this.onConfirm&&this.onConfirm(),this.hide())},onAccessLimitBack:function(){this.hideOnBack?this.hide():t.navigateBack()},show:function(){this.setData({showAccessLimitModal:!0})},hide:function(){this.setData({showAccessLimitModal:!1})},render:function(){var t=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s=i.main_text,n=i.button_text,o=i.sleep_interval;if(!this.data.showAccessLimitModal){n=n||"正在排队",(s=s||e).length;var a=o,r=0,c=0,h=function i(){var e=void 0,o=void 0,h=!0,d=Math.floor(r/10),m=s.length-2;0===c&&(c=d<m&&a-r>=10?10:a-r),e=s[Math.min(d,m)],r<a?(h=!0,o="正在排队("+c+"s)"):(o=n,e=s[s.length-1],h=!1),t.setData({confirmText:o,content:e,isPending:h}),r++,c--,r<=a&&(t.timer=setTimeout(i,1e3))};clearTimeout(this.timer),h()}}},{getAttachFromError:function(t){return!!(t&&t.res&&t.res.data&&t.res.data.error&&19e6===t.res.data.error.code)&&t.res.data.error.attach}});
},{isPage:false,isComponent:false,currentFile:'movie/tpls/access-limit.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/tpls/deal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=require("../scripts/tpl.js"),i=require("../scripts/global.js");module.exports=t.extends({key:"Deal",bindEvent:function(){this.page.onPreviewImage=this.onPreviewImage.bind(this)},onPreviewImage:function(t){var r=i.getPropSafely("target.dataset.img",t,null);r&&e.previewImage({_mt:{sceneToken:"my-2f15a4badc4a218f"},current:r,urls:[r]})}});
},{isPage:false,isComponent:false,currentFile:'movie/tpls/deal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("movie/vendors/finger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return Math.sqrt(t.x*t.x+t.y*t.y)}function i(i,s){var h=function(i,s){var h=t(i)*t(s);if(0===h)return 0;var n=function(t,i){return t.x*i.x+t.y*i.y}(i,s)/h;return n>1&&(n=1),Math.acos(n)}(i,s);return function(t,i){return t.x*i.y-i.x*t.y}(i,s)>0&&(h*=-1),180*h/Math.PI}var s=function(t){this.preV={x:null,y:null},this.pinchStartLen=null,this.scale=1,this.isDoubleTap=!1,this.rotate=t.rotate||function(){},this.touchStart=t.touchStart||function(){},this.multipointStart=t.multipointStart||function(){},this.multipointEnd=t.multipointEnd||function(){},this.pinch=t.pinch||function(){},this.swipe=t.swipe||function(){},this.tap=t.tap||function(){},this.doubleTap=t.doubleTap||function(){},this.longTap=t.longTap||function(){},this.singleTap=t.singleTap||function(){},this.pressMove=t.pressMove||function(){},this.touchMove=t.touchMove||function(){},this.touchEnd=t.touchEnd||function(){},this.touchCancel=t.touchCancel||function(){},this.delta=null,this.last=null,this.now=null,this.tapTimeout=null,this.touchTimeout=null,this.longTapTimeout=null,this.swipeTimeout=null,this.x1=this.x2=this.y1=this.y2=null,this.preTapPosition={x:null,y:null}};s.prototype={start:function(i){if(i.touches){this.now=Date.now(),this.x1=i.touches[0].pageX,this.y1=i.touches[0].pageY,this.delta=this.now-(this.last||this.now),this.touchStart(i),null!==this.preTapPosition.x&&(this.isDoubleTap=this.delta>0&&this.delta<=250&&Math.abs(this.preTapPosition.x-this.x1)<30&&Math.abs(this.preTapPosition.y-this.y1)<30),this.preTapPosition.x=this.x1,this.preTapPosition.y=this.y1,this.last=this.now;var s=this.preV;if(i.touches.length>1){this._cancelLongTap();var h={x:i.touches[1].pageX-this.x1,y:i.touches[1].pageY-this.y1};s.x=h.x,s.y=h.y,this.pinchStartLen=t(s),this.multipointStart(i)}this.longTapTimeout=setTimeout(function(){this.longTap(i)}.bind(this),750)}},move:function(s){if(s.touches){var h=this.preV,n=s.touches.length,e=s.touches[0].pageX,o=s.touches[0].pageY;if(this.isDoubleTap=!1,n>1){var u={x:s.touches[1].pageX-e,y:s.touches[1].pageY-o};null!==h.x&&(this.pinchStartLen>0&&(s.scale=t(u)/this.pinchStartLen,this.pinch(s)),s.angle=i(u,h),this.rotate(s)),h.x=u.x,h.y=u.y}else null!==this.x2?(s.deltaX=e-this.x2,s.deltaY=o-this.y2):(s.deltaX=0,s.deltaY=0),this.pressMove(s);this.touchMove(s),this._cancelLongTap(),this.x2=e,this.y2=o,s.touches.length>1&&this._cancelLongTap()}},end:function(t){this._cancelLongTap();var i=this;t.touches.length<2&&this.multipointEnd(t),this.touchEnd(t),this.x2&&Math.abs(this.x1-this.x2)>30||this.y2&&Math.abs(this.preV.y-this.y2)>30?(t.direction=this._swipeDirection(this.x1,this.x2,this.y1,this.y2),this.swipeTimeout=setTimeout((function(){i.swipe(t)}),0)):this.tapTimeout=setTimeout((function(){i.tap(t),i.isDoubleTap?(i.doubleTap(t),clearTimeout(i.touchTimeout),i.isDoubleTap=!1):i.touchTimeout=setTimeout((function(){i.singleTap(t)}),250)}),0),this.preV.x=0,this.preV.y=0,this.scale=1,this.pinchStartLen=null,this.x1=this.x2=this.y1=this.y2=null},cancel:function(t){clearTimeout(this.touchTimeout),clearTimeout(this.tapTimeout),clearTimeout(this.longTapTimeout),clearTimeout(this.swipeTimeout),this.touchCancel(t)},_cancelLongTap:function(){clearTimeout(this.longTapTimeout)},_swipeDirection:function(t,i,s,h){return Math.abs(t-i)>=Math.abs(s-h)?t-i>0?"Left":"Right":s-h>0?"Up":"Down"}},module.exports=s;
},{isPage:false,isComponent:false,currentFile:'movie/vendors/finger.js'});$gwx15_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_0 || [];
function gz$gwx15_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'banners']],[3,'length']])
Z([3,'onBannerChange'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'positionId']],[1,'2443']],[1,'banner-swiper'],[1,'']])
Z([3,'0'])
Z([3,'rgba(255,255,255,0.9)'])
Z([3,'rgba(255,255,255,0.4)'])
Z([3,'height:160rpx'])
Z([[7],[3,'banners']])
Z([[6],[[7],[3,'item']],[3,'link']])
Z([3,'onTapAdBanner'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'positionId']],[1,'2443']],[1,'banner-swiper-item'],[1,'']])
Z([[7],[3,'index']])
Z(z[8])
Z([3,'banner-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_0=true;
var x=['./movie/components/bannerAd/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_0_1()
var lIC=_v()
_(r,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
var aJC=_mz(z,'swiper',['autoplay',-1,'circular',-1,'indicatorDots',-1,'bindchange',1,'class',1,'current',2,'indicatorActiveColor',3,'indicatorColor',4,'style',5],[],e,s,gg)
var tKC=_v()
_(aJC,tKC)
var eLC=function(oNC,bMC,xOC,gg){
var fQC=_mz(z,'swiper-item',['catchtap',9,'class',1,'data-index',2,'data-url',3],[],oNC,bMC,gg)
var cRC=_mz(z,'image',['class',13,'mode',1,'src',2],[],oNC,bMC,gg)
_(fQC,cRC)
_(xOC,fQC)
return xOC
}
tKC.wxXCkey=4
_2z(z,7,eLC,e,s,gg,tKC,'item','index','{{item.link}}')
_(lIC,aJC)
}
lIC.wxXCkey=1
lIC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/components/bannerAd/index.wxml'] = [$gwx15_XC_0, './movie/components/bannerAd/index.wxml'];else __wxAppCode__['movie/components/bannerAd/index.wxml'] = $gwx15_XC_0( './movie/components/bannerAd/index.wxml' );
	;__wxRoute = "movie/components/bannerAd/index";__wxRouteBegin = true;__wxAppCurrentFile__="movie/components/bannerAd/index.js";define("movie/components/bannerAd/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../scripts/global.js"),e=require("../../scripts/stats2.js"),a={};Component({properties:{positionId:String,cinemaId:String,movieId:String},data:{banners:null},lifetimes:{ready:function(){var t=this;Promise.resolve(i.$location).then((function(t){if(!t||!t.city)return i.initCity()})).then((function(){t.initReport(),t.fetchData()}))},detached:function(){a.stats=null}},pageLifetimes:{show:function(){this.reported={},(0===this.current||this.current)&&this.reportModuleView(this.current)}},methods:{fetchData:function(){var t=this,e=i.$location||{},a=e.city,n=void 0===a?{}:a,o=e.locationCity,r=void 0===o?{}:o;i.request().get("/proxy/api/position/detail").query({ci:n.id,gpsCi:r.id,clientType:"wechat_small_program",channelId:i.channelId,userid:i.$user&&i.$user.userId,uuid:i.$uuid,positionIds:this.data.positionId,cinemaId:this.data.cinemaId||"",movieId:this.data.movieId||""}).header({"content-type":"application/json","x-host":"http://ad-admin.movie.vip.sankuai.com"}).end().then((function(i){if(200!==!i.statusCode&&i.body.data&&i.body.data[0]){var e=i.body.data[0].config;e&&e.length&&(t.setData({banners:e}),t.reportModuleView(0))}}))},initReport:function(){this.extra={movie_id:this.data.movieId||"",cinemaid:this.data.cinemaId||"",ci:i.$location&&i.$location.city&&i.$location.city.id,positionId:this.data.positionId},e({channel:"movie",appnm:"group_wxapp",noPending:!0,uid:function(){return i.$user.userId}})(a)},reportModuleView:function(i){if(this.reported=this.reported||{},!this.reported[i]&&this.data.banners&&this.data.banners[i]&&a&&a.stats&&"function"==typeof a.stats){var e=this.data.banners[i];a.stats("view","b_cy70t5em",t(t({},this.extra),{},{ad_id:e.adId,materialId:e.materialId}),{cid:"c_hw1gt8n5",category:"rediantong"}),"1378"===this.data.positionId&&a.stats("view","b_movie_coxobzzh_mv",{index:0,custom:{url:e.link}},{category:"movie"}),this.reported[i]=!0}},onBannerChange:function(t){this.current=t.detail.current,this.reportModuleView(this.current)},onTapAdBanner:function(e){var n=e.currentTarget.dataset,o=n.url,r=n.index,s=o;/^https?:\/\//.test(s)&&(s+=-1===s.indexOf("?")?"?from=mtwxapp":"&from=mtwxapp",s="/index/pages/h5/h5?f_token=1&f_openId=1&f_pos=1&f_ci=1&weburl=".concat(encodeURIComponent(s))),i.goto(s);var d=this.data.banners[r];d&&(a.stats("b_xmm5sgjk",t(t({},this.extra),{},{ad_id:d.adId,materialId:d.materialId}),{cid:"c_hw1gt8n5",category:"rediantong"}),"1378"===this.data.positionId&&a.stats("b_movie_coxobzzh_mc",{index:r,custom:{url:o}},{category:"movie"}))}}});
},{isPage:false,isComponent:true,currentFile:'movie/components/bannerAd/index.js'});require("movie/components/bannerAd/index.js");$gwx15_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_1 || [];
function gz$gwx15_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'notify']])
Z([3,'handleClose'])
Z([3,'dynamic-modal'])
Z([3,'doNothing'])
Z([3,'dynamic-modal-container'])
Z([[6],[[7],[3,'notify']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_1=true;
var x=['./movie/components/order/dynamicModal/dynamicModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_1_1()
var oTC=_v()
_(r,oTC)
if(_oz(z,0,e,s,gg)){oTC.wxVkey=1
var cUC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oVC=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var lWC=_n('richTag')
_rz(z,lWC,'content',5,e,s,gg)
_(oVC,lWC)
_(cUC,oVC)
_(oTC,cUC)
}
oTC.wxXCkey=1
oTC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/components/order/dynamicModal/dynamicModal.wxml'] = [$gwx15_XC_1, './movie/components/order/dynamicModal/dynamicModal.wxml'];else __wxAppCode__['movie/components/order/dynamicModal/dynamicModal.wxml'] = $gwx15_XC_1( './movie/components/order/dynamicModal/dynamicModal.wxml' );
	;__wxRoute = "movie/components/order/dynamicModal/dynamicModal";__wxRouteBegin = true;__wxAppCurrentFile__="movie/components/order/dynamicModal/dynamicModal.js";define("movie/components/order/dynamicModal/dynamicModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../scripts/global.js"),i=require("../../../scripts/stats2.js"),s={};Component({properties:{notify:Object,mvBid:String,clickBid:String},methods:{doNothing:function(){},handleClose:function(){this.triggerEvent("close")},handleBtnClick:function(){this.data.notify.jumpUrl&&t.goto(this.data.notify.jumpUrl),this.triggerEvent("close"),this.data.clickBid&&s.stats&&s.stats(this.data.clickBid)}},observers:{notify:function(t){t&&this.data.mvBid&&s.stats&&s.stats("view",this.data.mvBid)}},attached:function(){i({channel:"movie",appnm:"group_wxapp",noPending:!0,uid:function(){return t.$user.userId}})(s)},detached:function(){s.stats=null}});
},{isPage:false,isComponent:true,currentFile:'movie/components/order/dynamicModal/dynamicModal.js'});require("movie/components/order/dynamicModal/dynamicModal.js");$gwx15_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_2 || [];
function gz$gwx15_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'row'])
Z([[7],[3,'nodes']])
Z([[7],[3,'row']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'text']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'strong']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'tele']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'name']],[1,'link']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_2=true;
var x=['./movie/components/order/richTag/richTag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_2_1()
var tYC=_v()
_(r,tYC)
var eZC=function(o2C,b1C,x3C,gg){
var f5C=_v()
_(x3C,f5C)
var c6C=function(o8C,h7C,c9C,gg){
var lAD=_v()
_(c9C,lAD)
if(_oz(z,3,o8C,h7C,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(c9C,aBD)
if(_oz(z,4,o8C,h7C,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(c9C,tCD)
if(_oz(z,5,o8C,h7C,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(c9C,eDD)
if(_oz(z,6,o8C,h7C,gg)){eDD.wxVkey=1
}
lAD.wxXCkey=1
aBD.wxXCkey=1
tCD.wxXCkey=1
eDD.wxXCkey=1
return c9C
}
f5C.wxXCkey=2
_2z(z,2,c6C,o2C,b1C,gg,f5C,'item','index','')
return x3C
}
tYC.wxXCkey=2
_2z(z,1,eZC,e,s,gg,tYC,'row','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/components/order/richTag/richTag.wxml'] = [$gwx15_XC_2, './movie/components/order/richTag/richTag.wxml'];else __wxAppCode__['movie/components/order/richTag/richTag.wxml'] = $gwx15_XC_2( './movie/components/order/richTag/richTag.wxml' );
	;__wxRoute = "movie/components/order/richTag/richTag";__wxRouteBegin = true;__wxAppCurrentFile__="movie/components/order/richTag/richTag.js";define("movie/components/order/richTag/richTag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=require("../../../scripts/movie.js");Component({properties:{content:String,style:String},data:{nodes:null},lifetimes:{attached:function(){var e=this.handleContent(this.data.content);this.setData({nodes:e})}},methods:{onTapLink:function(e){var n=e.target.dataset.href||e.currentTarget.dataset.href;n&&t.goto(n)},onTapTele:function(t){e.makePhoneCall({phoneNumber:t.target.dataset.tele})},handleContent:function(e){return e&&e.split("\n").map(this.parseMiniTag)},parseMiniTag:function(e){for(var t=/\[(.*?)\]|<tel>(.*?)<\/tel>|{(.*?)::(.*?)}/,n=[],i=e.match(t);i;)n.push({name:"text",child:e.slice(0,i.index)}),void 0!==i[1]?n.push({name:"strong",child:i[1]}):void 0!==i[2]?n.push({name:"tele",child:i[2]}):void 0!==i[3]?n.push({name:"link",child:i[3],link:i[4]}):n.push({name:"text",child:i[0]}),i=(e=e.slice(i.index+i[0].length)).match(t);return e&&n.push({name:"text",child:e}),n}}});
},{isPage:false,isComponent:true,currentFile:'movie/components/order/richTag/richTag.js'});require("movie/components/order/richTag/richTag.js");$gwx15_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_3 || [];
function gz$gwx15_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'cinema']],[3,'callboardInfo']],[[6],[[6],[[7],[3,'cinema']],[3,'callboardInfo']],[3,'desc']]])
Z([[6],[[7],[3,'cinema']],[3,'nm']])
Z([3,'onTapCinema'])
Z([3,'mt-cinema-info-container'])
Z([3,'showMap'])
Z([3,'mt-showMap'])
Z([3,'mt-hover'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/map.png'])
Z([[6],[[7],[3,'cinema']],[3,'vipInfo']])
Z([3,'onTapVipInfo'])
Z([3,'vipcard-entry'])
Z([[6],[[6],[[7],[3,'cinema']],[3,'vipInfo']],[3,'isCardSales']])
Z([[6],[[6],[[7],[3,'cinema']],[3,'vipInfo']],[3,'url']])
Z([[6],[[6],[[7],[3,'cinema']],[3,'vipInfo']],[3,'superScript']])
Z([[7],[3,'showNoMoviesTip']])
Z([[2,'&&'],[[7],[3,'movies']],[[6],[[7],[3,'movies']],[3,'length']]])
Z([3,'mt-movie-list-container'])
Z([[7],[3,'movies']])
Z([a,[3,'mt-movie-card mt-'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'movie-card-start'],[1,'']],[3,' mt-'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'movie']],[3,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'current'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[6],[[7],[3,'item']],[3,'preferential']])
Z([3,'true'])
Z([3,'position:absolute;left:0;top:0;right:0;bottom:0;'])
Z(z[15])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([[2,'&&'],[[7],[3,'dates']],[[6],[[7],[3,'dates']],[3,'length']]])
Z([3,'mt-tab-container mt-one-px-border-both'])
Z(z[23])
Z([[7],[3,'dates']])
Z([3,'dayChangeHandler'])
Z([a,[3,'mt-tab-item mt-'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'day']],[[7],[3,'day']]],[1,'current'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'day']])
Z(z[22])
Z([[6],[[7],[3,'preInfo']],[3,'length']])
Z([[7],[3,'vipInfo']])
Z([[2,'&&'],[[7],[3,'vipInfo']],[[6],[[7],[3,'vipInfo']],[3,'length']]])
Z([[7],[3,'plist']])
Z([3,'tapCell'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'sourceOrderId']]]],[[2,'!'],[[2,'!'],[[7],[3,'source']]]]],[[2,'!=='],[[7],[3,'source']],[1,'orderlist']]])
Z([[6],[[7],[3,'item']],[3,'seqNo']])
Z([[6],[[7],[3,'item']],[3,'forbiddenTip']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'enterShowSeat']],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'/movie/pages/cinema/seat?showId\x3d'],[[6],[[7],[3,'item']],[3,'showId']]],[1,'\x26seqNo\x3d']],[[6],[[7],[3,'item']],[3,'seqNo']]],[1,'\x26cinemaId\x3d']],[[7],[3,'cinemaId']]],[1,'\x26showDate\x3d']],[[7],[3,'day']]],[[2,'?:'],[[7],[3,'sourceOrderId']],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'\x26sourceOrderId\x3d'],[[7],[3,'sourceOrderId']]],[1,'\x26source\x3d']],[[7],[3,'source']]],[1,'\x26seatCount\x3d']],[[7],[3,'seatCount']]],[1,'']]],[1,'']])
Z([a,[3,'mt-show mt-'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'nextDay']],[1,'show-has-tip'],[1,'']],z[18][3],[[2,'?:'],[[6],[[7],[3,'item']],[3,'preShowTag']],[1,'has-pre-show'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'nextDay']])
Z([[6],[[7],[3,'item']],[3,'preShowTag']])
Z([3,'mt-maoyan-price-wrapper flex flex-column flex-bottom'])
Z([[6],[[7],[3,'item']],[3,'sellPrSuffix']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'vipPrice']],[[6],[[7],[3,'item']],[3,'vipPriceNameNew']]])
Z([[6],[[7],[3,'item']],[3,'extraDescNew']])
Z([3,'mt-show-buy'])
Z([[2,'||'],[[2,'<='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,3]],[[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,5]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,3]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'ticketStatus']],[1,5]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'cinema']],[3,'sell']],[[6],[[7],[3,'movie']],[3,'id']]],[[2,'!'],[[6],[[7],[3,'plist']],[3,'length']]]])
Z([3,'mt-show-over'])
Z([[2,'!'],[[6],[[7],[3,'movie']],[3,'globalReleased']]])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/show-notyet.png'])
Z([3,'width: 77px;height: 72px;'])
Z([[2,'!'],[[6],[[7],[3,'show']],[3,'hasShow']]])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/show-over.png'])
Z([3,'width: 78px;height: 72px;'])
Z(z[64])
Z(z[65])
Z([[2,'>'],[[6],[[7],[3,'dates']],[3,'length']],[1,1]])
Z([[2,'&&'],[[6],[[7],[3,'cinema']],[3,'cinemaId']],[[2,'!'],[[6],[[7],[3,'cinema']],[3,'sell']]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'cinemas']],[3,'length']]]])
Z([[7],[3,'cinemas']])
Z([[9],[[10],[[7],[3,'item']]],[[8],'pagesource',[1,'cinema_cinema']]])
Z([3,'cinema-item'])
Z([[9],[[9],[[9],[[8],'showingAllDealList',[1,true]],[[8],'dealList',[[7],[3,'dealList']]]],[[8],'cinemaId',[[6],[[7],[3,'cinema']],[3,'cinemaId']]]],[[8],'dealClickBid',[[7],[3,'dealClickBid']]]])
Z([3,'deal-list'])
Z([[6],[[7],[3,'modal']],[3,'activityListModal']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_3=true;
var x=['./movie/pages/cinema/cinema.wxml','/movie/tpls/deal.wxml','/movie/tpls/cinema/cinema-item.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_3_1()
var oFD=e_[x[0]].i
var xGD=e_[x[0]].j
_ai(oFD,x[1],e_,x[0],1,1)
_ai(oFD,x[2],e_,x[0],1,39)
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(r,fID)
if(_oz(z,1,e,s,gg)){fID.wxVkey=1
var xUD=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oVD=_mz(z,'navigator',['catchtap',4,'class',1,'hoverClass',2],[],e,s,gg)
var fWD=_n('image')
_rz(z,fWD,'src',7,e,s,gg)
_(oVD,fWD)
_(xUD,oVD)
_(fID,xUD)
}
var cJD=_v()
_(r,cJD)
if(_oz(z,8,e,s,gg)){cJD.wxVkey=1
var cXD=_mz(z,'view',['bindtap',9,'class',1,'data-status',2,'data-url',3],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,13,e,s,gg)){hYD.wxVkey=1
}
hYD.wxXCkey=1
_(cJD,cXD)
}
var hKD=_v()
_(r,hKD)
if(_oz(z,14,e,s,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(r,oLD)
if(_oz(z,15,e,s,gg)){oLD.wxVkey=1
var oZD=_n('view')
_rz(z,oZD,'class',16,e,s,gg)
var c1D=_v()
_(oZD,c1D)
var o2D=function(a4D,l3D,t5D,gg){
var b7D=_mz(z,'view',['class',18,'data-index',1],[],a4D,l3D,gg)
var x9D=_mz(z,'image',['mode',20,'src',1],[],a4D,l3D,gg)
_(b7D,x9D)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,22,a4D,l3D,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
_(t5D,b7D)
return t5D
}
c1D.wxXCkey=4
_2z(z,17,o2D,e,s,gg,c1D,'item','index','')
var o0D=_mz(z,'scroll-view',['scrollX',23,'style',1],[],e,s,gg)
_(oZD,o0D)
_(oLD,oZD)
}
var cMD=_v()
_(r,cMD)
if(_oz(z,25,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(r,oND)
if(_oz(z,26,e,s,gg)){oND.wxVkey=1
}
var lOD=_v()
_(r,lOD)
if(_oz(z,27,e,s,gg)){lOD.wxVkey=1
var fAE=_mz(z,'scroll-view',['class',28,'scrollX',1],[],e,s,gg)
var cBE=_v()
_(fAE,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_mz(z,'view',['bindtap',31,'class',1,'data-date',2],[],cEE,oDE,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,34,cEE,oDE,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
_(oFE,aHE)
return oFE
}
cBE.wxXCkey=2
_2z(z,30,hCE,e,s,gg,cBE,'item','index','')
_(lOD,fAE)
}
var aPD=_v()
_(r,aPD)
if(_oz(z,35,e,s,gg)){aPD.wxVkey=1
}
var eJE=_v()
_(r,eJE)
var bKE=function(xME,oLE,oNE,gg){
var cPE=_v()
_(oNE,cPE)
if(_oz(z,37,xME,oLE,gg)){cPE.wxVkey=1
}
cPE.wxXCkey=1
return oNE
}
eJE.wxXCkey=2
_2z(z,36,bKE,e,s,gg,eJE,'item','index','')
var hQE=_v()
_(r,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_mz(z,'navigator',['bindtap',39,'data-redirect',1,'data-seqno',2,'data-tip',3,'data-url',4],[],oTE,cSE,gg)
var eXE=_n('view')
_rz(z,eXE,'class',44,oTE,cSE,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,45,oTE,cSE,gg)){bYE.wxVkey=1
}
var oZE=_v()
_(eXE,oZE)
if(_oz(z,46,oTE,cSE,gg)){oZE.wxVkey=1
}
var x1E=_n('view')
_rz(z,x1E,'class',47,oTE,cSE,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,48,oTE,cSE,gg)){o2E.wxVkey=1
}
var f3E=_v()
_(x1E,f3E)
if(_oz(z,49,oTE,cSE,gg)){f3E.wxVkey=1
}
var c4E=_v()
_(x1E,c4E)
if(_oz(z,50,oTE,cSE,gg)){c4E.wxVkey=1
}
o2E.wxXCkey=1
f3E.wxXCkey=1
c4E.wxXCkey=1
_(eXE,x1E)
var h5E=_n('view')
_rz(z,h5E,'class',51,oTE,cSE,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,52,oTE,cSE,gg)){o6E.wxVkey=1
var c7E=_v()
_(o6E,c7E)
if(_oz(z,53,oTE,cSE,gg)){c7E.wxVkey=1
}
var o8E=_v()
_(o6E,o8E)
if(_oz(z,54,oTE,cSE,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(o6E,l9E)
if(_oz(z,55,oTE,cSE,gg)){l9E.wxVkey=1
}
var a0E=_v()
_(o6E,a0E)
if(_oz(z,56,oTE,cSE,gg)){a0E.wxVkey=1
}
var tAF=_v()
_(o6E,tAF)
if(_oz(z,57,oTE,cSE,gg)){tAF.wxVkey=1
}
c7E.wxXCkey=1
o8E.wxXCkey=1
l9E.wxXCkey=1
a0E.wxXCkey=1
tAF.wxXCkey=1
}
else{o6E.wxVkey=2
}
o6E.wxXCkey=1
_(eXE,h5E)
bYE.wxXCkey=1
oZE.wxXCkey=1
_(tWE,eXE)
_(lUE,tWE)
return lUE
}
hQE.wxXCkey=2
_2z(z,38,oRE,e,s,gg,hQE,'item','index','')
var tQD=_v()
_(r,tQD)
if(_oz(z,58,e,s,gg)){tQD.wxVkey=1
var eBF=_n('view')
_rz(z,eBF,'class',59,e,s,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,60,e,s,gg)){bCF.wxVkey=1
var xEF=_mz(z,'image',['src',61,'style',1],[],e,s,gg)
_(bCF,xEF)
}
else if(_oz(z,63,e,s,gg)){bCF.wxVkey=2
var oFF=_mz(z,'image',['src',64,'style',1],[],e,s,gg)
_(bCF,oFF)
}
else{bCF.wxVkey=3
var fGF=_mz(z,'image',['src',66,'style',1],[],e,s,gg)
_(bCF,fGF)
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,68,e,s,gg)){oDF.wxVkey=1
}
bCF.wxXCkey=1
bCF.wxXCkey=3
bCF.wxXCkey=3
bCF.wxXCkey=3
oDF.wxXCkey=1
_(tQD,eBF)
}
var eRD=_v()
_(r,eRD)
if(_oz(z,69,e,s,gg)){eRD.wxVkey=1
var cHF=_v()
_(eRD,cHF)
if(_oz(z,70,e,s,gg)){cHF.wxVkey=1
var hIF=_v()
_(cHF,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_v()
_(lMF,tOF)
var ePF=_oz(z,73,oLF,cKF,gg)
var bQF=_gd(x[0],ePF,e_,d_)
if(bQF){
var oRF=_1z(z,72,oLF,cKF,gg) || {}
var cur_globalf=gg.f
tOF.wxXCkey=3
bQF(oRF,oRF,tOF,gg)
gg.f=cur_globalf
}
else _w(ePF,x[0],1,7625)
return lMF
}
hIF.wxXCkey=2
_2z(z,71,oJF,e,s,gg,hIF,'item','index','')
}
cHF.wxXCkey=1
}
var xSF=_v()
_(r,xSF)
var oTF=_oz(z,75,e,s,gg)
var fUF=_gd(x[0],oTF,e_,d_)
if(fUF){
var cVF=_1z(z,74,e,s,gg) || {}
var cur_globalf=gg.f
xSF.wxXCkey=3
fUF(cVF,cVF,xSF,gg)
gg.f=cur_globalf
}
else _w(oTF,x[0],1,7727)
var bSD=_v()
_(r,bSD)
if(_oz(z,76,e,s,gg)){bSD.wxVkey=1
}
_ic(x[3],e_,x[0],e,s,r,gg);
var oTD=_v()
_(r,oTD)
if(_oz(z,77,e,s,gg)){oTD.wxVkey=1
var hWF=_mz(z,'yoda',['bind:yodaevent',78,'id',1,'title',2],[],e,s,gg)
_(oTD,hWF)
}
oHD.wxXCkey=1
fID.wxXCkey=1
fID.wxXCkey=3
cJD.wxXCkey=1
hKD.wxXCkey=1
oLD.wxXCkey=1
oLD.wxXCkey=3
cMD.wxXCkey=1
oND.wxXCkey=1
lOD.wxXCkey=1
lOD.wxXCkey=3
aPD.wxXCkey=1
tQD.wxXCkey=1
tQD.wxXCkey=3
eRD.wxXCkey=1
bSD.wxXCkey=1
oTD.wxXCkey=1
oTD.wxXCkey=3
oFD.pop()
oFD.pop()
xGD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/cinema/cinema.wxml'] = [$gwx15_XC_3, './movie/pages/cinema/cinema.wxml'];else __wxAppCode__['movie/pages/cinema/cinema.wxml'] = $gwx15_XC_3( './movie/pages/cinema/cinema.wxml' );
	;__wxRoute = "movie/pages/cinema/cinema";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/cinema/cinema.js";define("movie/pages/cinema/cinema.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../scripts/movie.js"),require("../../scripts/user.js");var e=require("../../scripts/global.js"),i=require("../../scripts/date2.js"),a=require("../../scripts/page.js"),s=require("../../scripts/modal.js"),n=require("../../vendors/finger.js"),o=require("../../tpls/deal.js");a({data:{movie:{},movies:[],cinema:{},vipInfo:void 0,dates:[],show:{},plist:[],scrollLeft:0,animation:!1,dealList:[],preInfo:[],dealClickBid:"b_tastrbmr"},val_cid:"c_movie_a61ku8lc",onLoad:function(t){!e.isInit&&e.init(),e.user();var i=this;this.movieId=+t.movieId,this.cinemaId=t.cinemaId,this.data.cinemaId=this.cinemaId,this.poiId=t.poiId,this.movieName=t.movieName,this.data.day=t.day,this.deal=new o({page:this}),this.baseSize=e.$systemInfo.windowWidth/375*100,this.finger=new n({pressMove:function(t){i.setData({scrollLeft:i.data.scrollLeft+t.deltaX,animation:!1}),this.timeStamp&&(this.speed=t.deltaX/(t.timeStamp-this.timeStamp)),this.timeStamp=t.timeStamp},touchEnd:function(){this.speed=this.speed||0;var t=parseInt((-1*(i.data.scrollLeft+60*this.speed)+i.baseSize/2)/i.baseSize);this.speed=0,i.movieChange(t)}}),s(this,{activityListModal:{height:"auto"}}),t.sourceOrderId&&this.setData({sourceOrderId:t.sourceOrderId,source:t.source,seatCount:t.seatCount}),e.loading(!0)},onShow:function(){var t=this;e.$location&&e.$location.city&&e.$location.city.id?this.onPullDownRefresh():e.init().then((function(){return t.onPullDownRefresh()}))},onPullDownRefresh:function(){this.getCinema(),this.getShows(),this.options.sourceOrderId||this.getDealList()},onTapCinema:function(){var t="https://m.maoyan.com/mtrade/cinema/detail?cinemaId=".concat(this.cinemaId,"&from=mtwxapp");t="/index/pages/h5/h5?f_openId=1&f_pos=1&f_ci=1&weburl=".concat(encodeURIComponent(t)),e.goto(t)},showMap:function(){t.openLocation({latitude:this.data.cinema.lat,longitude:this.data.cinema.lng,name:this.data.cinema.nm,address:this.data.cinema.addr})},showActivityCell:function(){if(this.data.preInfo.length>1)this.activityListModal.show();else{var t=this.data.preInfo[0].preInfoUrl;this.getPreInfoDetail(t)}},hideActivityListModal:function(){this.activityListModal.hide()},tapMovie:function(t){var i=parseInt(-1*this.data.scrollLeft/this.baseSize+.5),a=parseInt((t.detail.x+60)/e.$systemInfo.windowWidth*375/100)-2;0!==a&&this.movieChange(i+a)},movieChange:function(t){t<0&&(t=0),t>this.data.movies.length-1&&(t=this.data.movies.length-1);var e=this.data.movies[t];if(e){this.movieId=e.id;var i=e.shows[0].showDate,a=e.shows[0];this.setData({scrollLeft:-1*this.baseSize*t,animation:!0,movie:e,preInfo:a.preferential?a.preInfo:[],dates:this.formatDates(e.shows),plist:this.formatPlist(a.plist,e.dur,i),day:i})}},getCinema:function(){var t=this,i=this,a=e.$user;e.request().get("/mmcs/cinema/v1/cinema.json").query({cinemaId:i.cinemaId,poiId:i.poiId,channelId:e.channelId,userid:e.$user.userId}).header({token:a.token}).host("api").decrawler().then((function(t){if(200===t.statusCode&&t.body.success){if(t.body.data.sc=t.body.data.s.toFixed(1),t.body.data.vipInfo){var a=-1===t.body.data.vipInfo.desc.indexOf("续费")?0:1;t.body.data.vipInfo.isCardSales=a;try{i.stats("view","view_b_Ip9LY",{cinemaid:i.cinemaId,custom:{cardstatus:a}})}catch(t){}}i.setData({cinema:t.body.data}),i.data.cinema.sell||e.disableRecommendCinema||i.getRecommendcinema()}})).catch((function(e){t.data.movies&&0!==t.data.movies.length?t.handleError(e):t.handleError(e,"page")}))},getRecommendcinema:function(){var t=this,i=e.$user,a=e.$location;e.request().get("/mmcs/cinema/v1/recommend/cinemas.json").query({cityId:a.city.id,channelId:e.channelId,cinemaId:t.cinemaId,poiId:t.poiId,needGroupPrice:0}).header({token:i.token}).host("api").ta().end().then((function(e){200===e.statusCode&&e.body.success&&t.setData({cinemas:e.body.data.cinemas})}))},getShows:function(){var a=this,s=e.$location||{city:{id:1}},n=e.$user;e.request().get("/mmcs/show/v2/cinema/shows.json").query({cinemaId:a.cinemaId,poiId:a.poiId,ci:s.city.id,uuid:e.$uuid,channelId:e.channelId,userid:e.$user.userId}).header({token:n.token}).host("api").decrawler().then((function(s){if(t.stopPullDownRefresh(),e.loading(!1),200===s.statusCode&&s.body.success&&s.body.data.sell){var n=s.body.data.movies,o=n[0],r=0,d=new i(Date.now()).toString("yyyy-MM-dd");n.forEach((function(t,i){t.img=e.img(t.img,180,250),t.shows[0].showDate>d&&(t.shows=[{hasShow:!1,plist:[],showDate:d,preferential:0}].concat(t.shows)),t.id===a.movieId&&(o=t,r=i)}));var c=o.shows[0].showDate,h=o.shows[0],u=h.preferential?h.preInfo:[];o.shows.forEach((function(t){t.showDate===a.data.day&&(h=t,c=a.data.day)})),a.setData({showNoMoviesTip:!n||0===n.length,movies:s.body.data.movies,movie:o,vipInfo:s.body.data.vipInfo,scrollLeft:-1*a.baseSize*r,animation:!0,dates:a.formatDates(o.shows),preInfo:u,plist:a.formatPlist(h.plist,o.dur,c),show:h,day:c}),s.body.data.vipInfo&&s.body.data.vipInfo.forEach((function(t){a.stats("view","view_b_vujOG",{cinemaid:a.cinemaId,custom:{cardstatus:t.isCardSales}})}))}})).catch((function(){a.setData({showNoMoviesTip:!0})}))},dayChangeHandler:function(t){var e=this;this.data.movie.shows.forEach((function(i){i.showDate===t.currentTarget.dataset.date&&e.setData({day:i.showDate,show:i,preInfo:i.preferential?i.preInfo:[],plist:e.formatPlist(i.plist,e.data.movie.dur,i.showDate)})}))},formatDates:function(t){return t.map((function(t){return{day:t.showDate,preferential:t.preferential,text:new i(t.showDate).toString("EMM月dd日")}}))},formatPlist:function(t,e,i){var a=this;return t.map((function(t){var s=t.tm.split(":"),n=+s[1]+ +e,o=+s[0]+parseInt(n/60);(n%=60)<10&&(n="0"+n),(o%=24)<10&&(o="0"+o),t.etm=o+":"+n,t.nextDay=i!==t.dt,t.showId=+t.seqNo.slice(8);try{a.stats("view","b_movie_ygu8nfli_mv",{cinemaid:a.cinemaId,custom:{seq_number:t.seqNo}})}catch(t){}return t}))},touchstart:function(t){this.finger.start(t)},touchmove:function(t){this.finger.move(t)},touchend:function(t){this.finger.end(t)},touchcancel:function(t){this.finger.cancel(t)},getDealList:function(){var t=this,i=e.$user,a=e.$location,s=!!i.userId||!!(""+i.userId).trim(),n={cinemaId:this.cinemaId,channel:12,channelId:e.channelId,uuid:e.$uuid,ci:a.city.id};s&&(n.userid=i.userId),e.request().get("/goods/queryDealList.json").query(n).header({token:i.token}).host("api").ta().end().then((function(i){200===i.statusCode&&i.body.success&&i.body.data.dealList&&(t.stats("b_h9y71d6k"),t.setData({dealList:i.body.data.dealList.filter((function(t){return!t.groupDealFlag})).map((function(t){return t.imageUrl=e.img(t.imageUrl,144,144),t}))}))}))},tapCell:function(e){var i=e.currentTarget.dataset,a=i.url,s=i.tip,n=i.redirect;n="true"===n,a?(a=/^\//.test(a)?a:"/"+a,n?t.redirectTo({url:a}):t.navigateTo({url:a})):this.toast(s||"很抱歉，无法进入在线选座"),this.stats("b_movie_ygu8nfli_mc\t",{cinemaid:this.cinemaId,custom:{seq_number:i.seqno}})},showActDetail:function(t){var e=t.currentTarget.dataset.url;this.getPreInfoDetail(e)},getPreInfoDetail:function(i){i=i.replace("http://","https://"),t.canIUse("web-view")?e.goto(i):this.toast("微信版本过低，请升级后查看")},onTapVipInfo:function(t){var i=t.currentTarget.dataset,a=i.url,s=i.status,n=i.midentry;e.goto(a);var o=n?"click_b_s6YNr":"click_b_Nz6Fi";this.stats(o,{cinemaid:this.cinemaId,custom:{cardstatus:s}})},onTapDeal:function(i){var a=this,s=i.currentTarget.dataset,n=s.url,o=s.val_bid;this.stats(o),e.user(!0).then((function(){t.navigateTo({url:n})})).catch((function(){if(!e.$user.isBindMobile){var t=e.loginPath;5===e.pages().length&&(t=t+"?redirectUrl="+encodeURIComponent("/movie/pages/cinema/cinema?"+e.queryStringify(a.options))),e.goto(t)}}))}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/cinema/cinema.js'});require("movie/pages/cinema/cinema.js");$gwx15_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_4 || [];
function gz$gwx15_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mt-movie-info-container mt-one-px-border-bottom'])
Z([3,'mt-img mt-movie-image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([3,'mt-movie-info'])
Z([[6],[[7],[3,'movie']],[3,'sc']])
Z([[6],[[7],[3,'movie']],[3,'starArray']])
Z([3,'30'])
Z([a,[3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/star-'],[[7],[3,'item']],[3,'.png']])
Z(z[7])
Z([[2,'!'],[[6],[[7],[3,'movie']],[3,'sc']]])
Z(z[5])
Z([3,'mt-movie-category'])
Z([[6],[[7],[3,'movie']],[1,'3d']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'movie']],[1,'3d']]],[[6],[[7],[3,'movie']],[1,'imax']]])
Z([[6],[[7],[3,'movie']],[1,'imax']])
Z([3,'mt-select-sticky'])
Z([3,'mt-tab-container mt-one-px-border-top'])
Z([3,'true'])
Z([[7],[3,'dates']])
Z([3,'dayChangeHandler'])
Z([a,[3,'mt-tab-item mt-'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'day']],[[7],[3,'day']]],[1,'current'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'day']])
Z([[6],[[7],[3,'item']],[3,'isPredate']])
Z([[9],[[9],[[9],[[9],[[8],'showBgModal',[[7],[3,'showBgModal']]],[[8],'selectBarItems',[[7],[3,'selectBarItems']]]],[[8],'selectItems',[[7],[3,'selectItems']]]],[[8],'selectedItems',[[7],[3,'selectedItems']]]],[[8],'activeAreaFilter',[[7],[3,'activeAreaFilter']]]])
Z([3,'select-bar'])
Z([[7],[3,'cinemas']])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'day',[[7],[3,'day']]]],[[8],'movieId',[[6],[[7],[3,'movie']],[3,'id']]]],[[8],'pagesource',[1,'cinema_movie']]])
Z([3,'cinema-item'])
Z([[2,'&&'],[[7],[3,'noCinema']],[[2,'==='],[[6],[[7],[3,'cinemas']],[3,'length']],[1,0]]])
Z([3,'doNothing'])
Z([3,'mt-no-cinema mt-error-page mt-middle-center-page'])
Z([3,'profile-empty'])
Z([3,'https://static.meituan.net/bs/myfe/wxapp/file/images/profile-empty.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'noCinema']]],[[2,'==='],[[6],[[7],[3,'cinemas']],[3,'length']],[1,0]]])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_4=true;
var x=['./movie/pages/cinema/movie.wxml','/movie/tpls/cinema/cinema-item.wxml','/movie/tpls/_select-bar.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_4_1()
var cYF=e_[x[0]].i
var oZF=e_[x[0]].j
_ai(cYF,x[1],e_,x[0],1,1)
_ai(cYF,x[2],e_,x[0],1,53)
var e4F=_n('view')
_rz(z,e4F,'class',0,e,s,gg)
var b5F=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(e4F,b5F)
var o6F=_n('view')
_rz(z,o6F,'class',4,e,s,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,5,e,s,gg)){x7F.wxVkey=1
var c0F=_v()
_(x7F,c0F)
var hAG=function(cCG,oBG,oDG,gg){
var aFG=_mz(z,'image',['height',7,'src',1,'width',2],[],cCG,oBG,gg)
_(oDG,aFG)
return oDG
}
c0F.wxXCkey=4
_2z(z,6,hAG,e,s,gg,c0F,'item','index','')
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,10,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(o6F,f9F)
if(_oz(z,11,e,s,gg)){f9F.wxVkey=1
}
var tGG=_n('view')
_rz(z,tGG,'class',12,e,s,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,13,e,s,gg)){eHG.wxVkey=1
}
var bIG=_v()
_(tGG,bIG)
if(_oz(z,14,e,s,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(tGG,oJG)
if(_oz(z,15,e,s,gg)){oJG.wxVkey=1
}
eHG.wxXCkey=1
bIG.wxXCkey=1
oJG.wxXCkey=1
_(o6F,tGG)
x7F.wxXCkey=1
x7F.wxXCkey=3
o8F.wxXCkey=1
f9F.wxXCkey=1
_(e4F,o6F)
_(r,e4F)
var xKG=_n('view')
_rz(z,xKG,'class',16,e,s,gg)
var oLG=_mz(z,'scroll-view',['class',17,'scrollX',1],[],e,s,gg)
var fMG=_v()
_(oLG,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_mz(z,'view',['bindtap',20,'class',1,'data-date',2],[],oPG,hOG,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,23,oPG,hOG,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
_(cQG,lSG)
return cQG
}
fMG.wxXCkey=2
_2z(z,19,cNG,e,s,gg,fMG,'item','index','')
_(xKG,oLG)
var tUG=_v()
_(xKG,tUG)
var eVG=_oz(z,25,e,s,gg)
var bWG=_gd(x[0],eVG,e_,d_)
if(bWG){
var oXG=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
tUG.wxXCkey=3
bWG(oXG,oXG,tUG,gg)
gg.f=cur_globalf
}
else _w(eVG,x[0],1,1649)
_(r,xKG)
var xYG=_v()
_(r,xYG)
var oZG=function(c2G,f1G,h3G,gg){
var c5G=_v()
_(h3G,c5G)
var o6G=_oz(z,28,c2G,f1G,gg)
var l7G=_gd(x[0],o6G,e_,d_)
if(l7G){
var a8G=_1z(z,27,c2G,f1G,gg) || {}
var cur_globalf=gg.f
c5G.wxXCkey=3
l7G(a8G,a8G,c5G,gg)
gg.f=cur_globalf
}
else _w(o6G,x[0],1,1903)
return h3G
}
xYG.wxXCkey=2
_2z(z,26,oZG,e,s,gg,xYG,'item','index','')
var l1F=_v()
_(r,l1F)
if(_oz(z,29,e,s,gg)){l1F.wxVkey=1
var t9G=_mz(z,'view',['catchtouchmove',30,'class',1],[],e,s,gg)
var e0G=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(t9G,e0G)
_(l1F,t9G)
}
var a2F=_v()
_(r,a2F)
if(_oz(z,34,e,s,gg)){a2F.wxVkey=1
}
_ic(x[3],e_,x[0],e,s,r,gg);
var t3F=_v()
_(r,t3F)
if(_oz(z,35,e,s,gg)){t3F.wxVkey=1
var bAH=_mz(z,'yoda',['bind:yodaevent',36,'id',1,'title',2],[],e,s,gg)
_(t3F,bAH)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
a2F.wxXCkey=1
t3F.wxXCkey=1
t3F.wxXCkey=3
cYF.pop()
cYF.pop()
oZF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/cinema/movie.wxml'] = [$gwx15_XC_4, './movie/pages/cinema/movie.wxml'];else __wxAppCode__['movie/pages/cinema/movie.wxml'] = $gwx15_XC_4( './movie/pages/cinema/movie.wxml' );
	;__wxRoute = "movie/pages/cinema/movie";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/cinema/movie.js";define("movie/pages/cinema/movie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});Object.assign;require("../../scripts/movie.js"),require("../../scripts/user.js");var a=require("../../scripts/global.js"),i=require("../../scripts/page.js"),s=require("../../scripts/date2.js"),n=require("../../tpls/_select-bar.js"),o=t(t({},n),{},{_scrollTop:0,data:t({movie:{},dates:[],cinemas:[],noCinema:!1,day:null,cinemasMap:{}},n.data),val_cid:"c_movie_fplu8lor",onLoad:function(t){var i=this,s=this;this.movieId=t.movieId,a.$location&&a.$location.city&&a.$location.city.id?this.onPullDownRefresh():a.init().then((function(){return s.onPullDownRefresh()})),this.on("refreshCinemas",(function(){i.setData({cinemasMap:{}}),i.getCinemas()})),this.on("toggleSelectBar",(function(t){if(t&&i._scrollTop<198&&e.pageScrollTo){var s=198*a.$systemInfo.screenWidth/750*2;setTimeout((function(){return e.pageScrollTo({scrollTop:s})}),100)}})),o.val_val={custom:{city_id:a.getPropSafely("$location.city.id",a,1)}}},dayChangeHandler:function(t){var e=t.currentTarget.dataset.date,a=this.data.cinemasMap[e];this.setData({noCinema:a&&!a.length,day:e,cinemas:a||[]}),this.data.cinemasMap[e]||(this.getCinemas(!1),this.getSelectItemsByDate(e))},getMovie:function(){var t=this;a.request().get("/mmdb/movie/v5/"+this.movieId+".json").query("channelId",a.channelId).host("api").decrawler().then((function(e){200===e.statusCode&&e.body.data&&t.setData({movie:t.formatMovie(e.body.data.movie)})})).catch((function(e){t.data.cinemas&&0!==t.data.cinemas.length?t.handleError(e):t.handleError(e,"page")}))},formatMovie:function(t){if(t.img=a.img(t.img,220,300),t["3d"]=/3D/.test(t.ver),t.imax=/IMAX/.test(t.ver),t.sc){var e=parseInt(t.sc+.5);for(t.starArray=[];t.starArray.length<parseInt(e/2);)t.starArray.push("full");for(e%2==1&&t.starArray.push("half");t.starArray.length<5;)t.starArray.push("empty");t.sc=t.sc.toFixed(1)}return t},getShowDates:function(t){var e=this,i=a.$location,s=a.$user;a.request().get("/mmcs/show/v1/movie/showdays.json").query({cityId:i.city.id,movieId:e.movieId,channelId:a.channelId}).header({token:s.token}).host("api").ta().end().then((function(a){200===a.statusCode&&a.body.data?(e.setData({dates:e.formatDates(a.body.data.dates),day:a.body.data.dates[0].date}),t()):e.setData({noCinema:!0,cinemas:[]})}))},getCinemas:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],i=this,s=a.$location,n=a.$user;this.setData({noCinema:!1}),a.loading(e);var o=t({ci:s.city.id,cityId:s.city.id,movieId:i.movieId,channelId:a.channelId,showDate:i.data.day,offset:0,limit:300,userid:n.userId,utm_term:7.5,client:"iphone",needGroupPrice:0},this.data.selectedItems);s&&s.latitude&&(o.lng=s.longitude,o.lat=s.latitude),a.request().get("/mmcs/cinema/v1/select/movie/cinemas.json").query(o).header({token:n.token}).host("api").ta().end().then((function(t){if(200===t.statusCode&&t.body.data){var e=i.formatCinemas(t.body.data.cinemas);i.setData({cinemas:e,noCinema:e&&!e.length}),a.loading(!1),i.data.cinemasMap[i.data.day]=i.data.cinemas}}))},tapShow:function(t){var e=t.currentTarget.dataset,i=e.day,s=e.id,n=e.seqno,o=e.status;if(2==o||3==o)return this.toast("因系统原因，该场次暂停售票，请稍后再试",1500);a.goto("seat?seqNo="+n+"&showId="+s+"&showDate="+i)},formatDates:function(t){return t.map((function(t){return{isPredate:t.isPredate,day:t.date,text:new s(t.date).toString("EMM月dd日")}}))},formatCinemas:function(t){var e=a.$location;return t.map((function(t){return t.showPrice=!!+t.sellPrice,e.locationCity&&e.city.id===e.locationCity.id?parseFloat(t.distance)<1&&(t.distance=1e3*parseFloat(t.distance)+"m"):delete t.distance,t}))},getSelectItemsByDate:function(t){this.getSelectItems(this.movieId,t)},onPullDownRefresh:function(){var t=this;this.getMovie(),this.getShowDates((function(){t.getCinemas(!1),t.getSelectItemsByDate(t.data.dates[0].day)}))},onPageScroll:function(t){var e=t.scrollTop;this._scrollTop=e}});i(o);
},{isPage:true,isComponent:true,currentFile:'movie/pages/cinema/movie.js'});require("movie/pages/cinema/movie.js");$gwx15_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_5 || [];
function gz$gwx15_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'regions']])
Z([3,'hidePriceDetail'])
Z([a,[3,'mt-seat-block '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonex'],[1,'']]])
Z([3,'width:100%;'])
Z([3,'hideLayer'])
Z([a,[3,'mt-forbid-img'],[[2,'?:'],[[7],[3,'showLayer']],[1,' mt-show'],[1,'']]])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/seat-forbid-tips.png'])
Z([[7],[3,'showRemind']])
Z([3,'mt-info-block'])
Z([[2,'?:'],[[7],[3,'showGuide']],[1,'z-index: 10000; width: 100%; position: relative; border-bottom: none;'],[1,'width: 100%']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'seatData']],[3,'sections']],[3,'length']],[1,1]],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'shareSeat']],[3,'role']],[1,'guest']],[[2,'!=='],[[6],[[7],[3,'shareSeat']],[3,'status']],[1,0]]]]])
Z([3,'position: relative;'])
Z([3,'mt-seat-section-info'])
Z([[2,'?:'],[[7],[3,'showGuide']],[1,'z-index: 11;'],[1,'']])
Z([[6],[[7],[3,'seatData']],[3,'sections']])
Z([3,'mt-seat-section-item'])
Z([3,'mt-seat-section-icon'])
Z([[6],[[7],[3,'item']],[3,'sectionIcon']])
Z([[6],[[7],[3,'item']],[3,'sectionPrice']])
Z([[6],[[7],[3,'item']],[3,'sectionActivity']])
Z([3,'hideGuide'])
Z([a,[3,'mt-guide-img'],[[2,'?:'],[[7],[3,'showGuide']],[1,' mt-show'],[1,'']]])
Z([3,'https://static.meituan.net/bs/myfe/wxapp/file/images/seat-section-tips.png'])
Z([[6],[[7],[3,'progress']],[3,'showProgress']])
Z([[2,'&&'],[[6],[[7],[3,'seatData']],[3,'notice']],[[2,'>'],[[6],[[6],[[7],[3,'seatData']],[3,'notice']],[3,'length']],[1,0]]])
Z(z[24])
Z([a,[3,'mt-notice-block '],[[2,'?:'],[[6],[[7],[3,'seatData']],[3,'showNotice']],[1,'mt-showing'],[1,'']]])
Z([3,'index'])
Z([3,'notice'])
Z([[6],[[7],[3,'seatData']],[3,'notice']])
Z([[2,'||'],[[6],[[7],[3,'seatData']],[3,'showNotice']],[[2,'==='],[[7],[3,'index']],[1,0]]])
Z([3,'mt-notice-icon'])
Z([[6],[[7],[3,'notice']],[3,'imgUrl']])
Z([[2,'&&'],[[6],[[7],[3,'seatData']],[3,'notice']],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'seatData']],[3,'notice']],[3,'length']],[1,1]],[[2,'>'],[[6],[[6],[[6],[[6],[[7],[3,'seatData']],[3,'notice']],[1,0]],[3,'detail']],[3,'length']],[[6],[[7],[3,'seatData']],[3,'noticeMaxLength']]]]])
Z([3,'showNotice'])
Z([3,'mt-show-notice'])
Z([3,'https://static.meituan.net/bs/myfe/wxapp/file/images/rectangle.png'])
Z([3,'display: none'])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'seatData']],[3,'image']],[3,'selectSeatImages']],[3,'length']],[1,0]])
Z([[6],[[6],[[7],[3,'seatData']],[3,'image']],[3,'selectSeatImages']])
Z([3,'scaleToFill'])
Z([[6],[[7],[3,'item']],[3,'selectImageUrl']])
Z([3,'width: 70px; height: 70px;'])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'seatData']],[3,'image']],[3,'selectedImages']],[3,'length']],[1,0]])
Z([[6],[[6],[[7],[3,'seatData']],[3,'image']],[3,'selectedImages']])
Z(z[40])
Z([[7],[3,'item']])
Z(z[42])
Z([3,'scroll'])
Z([3,'touchend'])
Z([3,'touchmove'])
Z([3,'touchstart'])
Z([[7],[3,'translateX']])
Z([[7],[3,'translateY']])
Z([[7],[3,'allowScroll']])
Z(z[54])
Z([a,[3,'height: 65vh; position: relative;'],[[2,'?:'],[[2,'&&'],[[7],[3,'isIphone']],[[7],[3,'gpuSpeed']]],[1,'will-change:scroll-position;'],[1,'']]])
Z([3,'setOrigin'])
Z([3,'mt-item'])
Z([[6],[[7],[3,'scaleInfo']],[3,'scaleTo']])
Z([3,'1'])
Z([[6],[[6],[[7],[3,'regions']],[1,0]],[3,'regionName']])
Z([a,[3,'width: '],[[7],[3,'seatWidth']],[3,'px; -webkit-transform: scale('],z[59],[3,'); -webkit-transform-origin: '],[[7],[3,'originX']],[3,'% '],[[7],[3,'originY']],[3,'%; transition: -webkit-transform .5s; position: absolute; top: '],[[2,'-'],[[6],[[7],[3,'scaleInfo']],[3,'seatTop']]],[3,'px; left: '],[[2,'-'],[[2,'-'],[[6],[[7],[3,'scaleInfo']],[3,'seatLeft']],[1,40]]],[3,'px;'],[[2,'?:'],[[2,'&&'],[[7],[3,'isIphone']],[[7],[3,'gpuSpeed']]],[1,'will-change:transform;'],[1,'']]])
Z([[6],[[7],[3,'seatData']],[3,'hallName']])
Z([3,'mt-buy-block'])
Z([[2,'?:'],[[7],[3,'showLayer']],[1,'z-index: 10000'],[1,'']])
Z([3,'showLayer'])
Z([3,'formSubmit'])
Z([3,'mt-form'])
Z([3,'true'])
Z([[2,'==='],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]])
Z([[6],[[6],[[7],[3,'seatData']],[3,'image']],[3,'seatLegends']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'legendName']],[1,'情侣座']],[1,'mt-double-width'],[1,'']])
Z([[6],[[7],[3,'item']],[3,'legendIcon']])
Z([[2,'+'],[[2,'+'],[1,'background-image: url(https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/seat-'],[[6],[[7],[3,'seatLegend']],[[6],[[7],[3,'item']],[3,'legendType']]]],[1,'.png);']])
Z([a,[3,'mt-buy-seatinfo-wrapper'],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'recommendSeats']],[3,'length']],[1,0]],[[7],[3,'isShowRecommend']]],[1,' mt-buy-seatinfo-wrapper-recommend'],[1,'']],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[1,' mt-buy-seatinfo-wrapper-selected'],[1,'']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'recommendSeats']],[3,'length']],[1,0]],[[7],[3,'isShowRecommend']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'isShowRecommend']]]])
Z([[2,'&&'],[[6],[[7],[3,'seatsPriceDetails']],[3,'length']],[[7],[3,'seatsPriceDetailsDisplay']]])
Z([3,'showPriceDetail'])
Z([3,'mt-price-detail'])
Z([[7],[3,'showPriceDetail']])
Z([3,'seatsPriceDetail'])
Z([[7],[3,'seatsPriceDetails']])
Z([3,'sectionName'])
Z([[6],[[7],[3,'seatsPriceDetail']],[3,'display']])
Z([3,'mt-section-price-info'])
Z([3,'detail'])
Z([[6],[[7],[3,'seatsPriceDetail']],[3,'detail']])
Z(z[27])
Z([[6],[[7],[3,'detail']],[3,'activity']])
Z([[6],[[7],[3,'seatsPriceDetails']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]])
Z([3,'idx'])
Z([3,'selectedItem'])
Z([[7],[3,'selectedData']])
Z([3,'handleCancelSeat'])
Z([a,[3,'mt-selected-seats '],[[2,'?:'],[[2,'=='],[[7],[3,'idx']],[1,3]],[1,'mt-selected-seats-last'],[1,'']]])
Z([[6],[[7],[3,'selectedItem']],[3,'columnId']])
Z([[6],[[7],[3,'selectedItem']],[3,'seatNo']])
Z([[6],[[7],[3,'selectedItem']],[3,'regionId']])
Z([[6],[[7],[3,'selectedItem']],[3,'rowNum']])
Z([[6],[[7],[3,'seat']],[3,'sectionId']])
Z([a,[3,'background-color:'],[[7],[3,'cancelColor']],[3,';']])
Z([[6],[[6],[[7],[3,'desc']],[[7],[3,'idx']]],[3,'price']])
Z([[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'desc']],[[7],[3,'idx']]],[3,'activity']]]])
Z([3,'mt-submit-block'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'selectedData']],[3,'length']],[1,0]],[[2,'<='],[[6],[[7],[3,'selectedData']],[3,'length']],[[6],[[7],[3,'seatData']],[3,'buyNumLimit']]]])
Z([3,'onSubmitOrder'])
Z([3,'mt-submit mt-flex'])
Z([[7],[3,'cinemaId']])
Z([[7],[3,'checkedSeats']])
Z([[6],[[7],[3,'seatData']],[3,'seqNo']])
Z([3,'submit'])
Z([[7],[3,'totalPrice']])
Z([3,'loadingChange'])
Z([[6],[[7],[3,'pageToastData']],[3,'loading_hidden']])
Z(z[115])
Z([[6],[[7],[3,'pageToastData']],[3,'submitOrder_hidden']])
Z([[10],[[7],[3,'pageToastData']]])
Z([3,'toast_seats_limit_alert'])
Z(z[119])
Z([3,'toast_seats_select_alert'])
Z(z[119])
Z([3,'toast_seats_select_alert2'])
Z([3,'confirmDesc'])
Z([3,'知道了'])
Z([[6],[[7],[3,'pageToastData']],[3,'submitOrder_fail_hidden']])
Z([3,'预定失败'])
Z([3,'closeDynamicModal'])
Z([3,'b_movie_ckadi7m4_mc'])
Z([3,'b_movie_ckadi7m4_mv'])
Z([[7],[3,'myNotify']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
Z([[10],[[7],[3,'AccessLimit']]])
Z([3,'access-limit-modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_5=true;
var x=['./movie/pages/cinema/seat.wxml','../toast/toast.wxml','../../tpls/access-limit.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_5_1()
var xCH=e_[x[0]].i
var oDH=e_[x[0]].j
_ai(xCH,x[1],e_,x[0],1,1)
_ai(xCH,x[2],e_,x[0],1,37)
var fEH=_v()
_(r,fEH)
if(_oz(z,0,e,s,gg)){fEH.wxVkey=1
var hGH=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var cIH=_mz(z,'image',['catchtap',4,'class',1,'src',2],[],e,s,gg)
_(hGH,cIH)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,7,e,s,gg)){oHH.wxVkey=1
}
var oJH=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,10,e,s,gg)){lKH.wxVkey=1
var bOH=_n('view')
_rz(z,bOH,'style',11,e,s,gg)
var oPH=_mz(z,'scroll-view',['scrollX',-1,'class',12,'style',1],[],e,s,gg)
var xQH=_v()
_(oPH,xQH)
var oRH=function(cTH,fSH,hUH,gg){
var cWH=_n('view')
_rz(z,cWH,'class',15,cTH,fSH,gg)
var aZH=_mz(z,'image',['class',16,'src',1],[],cTH,fSH,gg)
_(cWH,aZH)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,18,cTH,fSH,gg)){oXH.wxVkey=1
}
var lYH=_v()
_(cWH,lYH)
if(_oz(z,19,cTH,fSH,gg)){lYH.wxVkey=1
}
oXH.wxXCkey=1
lYH.wxXCkey=1
_(hUH,cWH)
return hUH
}
xQH.wxXCkey=4
_2z(z,14,oRH,e,s,gg,xQH,'item','index','')
_(bOH,oPH)
var t1H=_mz(z,'image',['catchtap',20,'class',1,'src',2],[],e,s,gg)
_(bOH,t1H)
_(lKH,bOH)
}
var aLH=_v()
_(oJH,aLH)
if(_oz(z,23,e,s,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(oJH,tMH)
if(_oz(z,24,e,s,gg)){tMH.wxVkey=1
}
var eNH=_v()
_(oJH,eNH)
if(_oz(z,25,e,s,gg)){eNH.wxVkey=1
var e2H=_n('view')
_rz(z,e2H,'class',26,e,s,gg)
var o4H=_v()
_(e2H,o4H)
var x5H=function(f7H,o6H,c8H,gg){
var o0H=_v()
_(c8H,o0H)
if(_oz(z,30,f7H,o6H,gg)){o0H.wxVkey=1
var cAI=_mz(z,'image',['class',31,'src',1],[],f7H,o6H,gg)
_(o0H,cAI)
}
o0H.wxXCkey=1
o0H.wxXCkey=3
return c8H
}
o4H.wxXCkey=4
_2z(z,29,x5H,e,s,gg,o4H,'notice','index','')
var b3H=_v()
_(e2H,b3H)
if(_oz(z,33,e,s,gg)){b3H.wxVkey=1
var oBI=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
var lCI=_n('image')
_rz(z,lCI,'src',36,e,s,gg)
_(oBI,lCI)
_(b3H,oBI)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
_(eNH,e2H)
}
lKH.wxXCkey=1
lKH.wxXCkey=3
aLH.wxXCkey=1
tMH.wxXCkey=1
eNH.wxXCkey=1
eNH.wxXCkey=3
_(hGH,oJH)
var aDI=_n('view')
_rz(z,aDI,'style',37,e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,38,e,s,gg)){tEI.wxVkey=1
var eFI=_v()
_(tEI,eFI)
var bGI=function(xII,oHI,oJI,gg){
var cLI=_mz(z,'image',['mode',40,'src',1,'style',2],[],xII,oHI,gg)
_(oJI,cLI)
return oJI
}
eFI.wxXCkey=4
_2z(z,39,bGI,e,s,gg,eFI,'item','index','')
}
else if(_oz(z,43,e,s,gg)){tEI.wxVkey=2
var hMI=_v()
_(tEI,hMI)
var oNI=function(oPI,cOI,lQI,gg){
var tSI=_mz(z,'image',['mode',45,'src',1,'style',2],[],oPI,cOI,gg)
_(lQI,tSI)
return lQI
}
hMI.wxXCkey=4
_2z(z,44,oNI,e,s,gg,hMI,'item','index','')
}
tEI.wxXCkey=1
tEI.wxXCkey=3
tEI.wxXCkey=3
_(hGH,aDI)
var eTI=_mz(z,'scroll-view',['bindscroll',48,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'scrollLeft',4,'scrollTop',5,'scrollX',6,'scrollY',7,'style',8],[],e,s,gg)
var bUI=_mz(z,'view',['bindtransitionend',57,'class',1,'data-scaleto',2,'data-sectionid',3,'data-sectionname',4,'style',5],[],e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,63,e,s,gg)){oVI.wxVkey=1
}
oVI.wxXCkey=1
_(eTI,bUI)
_(hGH,eTI)
var xWI=_mz(z,'view',['class',64,'style',1],[],e,s,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,66,e,s,gg)){oXI.wxVkey=1
}
var fYI=_mz(z,'form',['bindsubmit',67,'class',1,'reportSubmit',2],[],e,s,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,70,e,s,gg)){cZI.wxVkey=1
var h1I=_v()
_(cZI,h1I)
var o2I=function(o4I,c3I,l5I,gg){
var t7I=_mz(z,'image',['class',72,'src',1,'style',2],[],o4I,c3I,gg)
_(l5I,t7I)
return l5I
}
h1I.wxXCkey=4
_2z(z,71,o2I,e,s,gg,h1I,'item','index','')
}
var e8I=_n('view')
_rz(z,e8I,'class',75,e,s,gg)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,76,e,s,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(e8I,o0I)
if(_oz(z,77,e,s,gg)){o0I.wxVkey=1
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,78,e,s,gg)){xAJ.wxVkey=1
var fCJ=_mz(z,'view',['catchtap',79,'class',1],[],e,s,gg)
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,81,e,s,gg)){cDJ.wxVkey=1
var hEJ=_v()
_(cDJ,hEJ)
var oFJ=function(oHJ,cGJ,lIJ,gg){
var tKJ=_v()
_(lIJ,tKJ)
if(_oz(z,85,oHJ,cGJ,gg)){tKJ.wxVkey=1
var eLJ=_n('view')
_rz(z,eLJ,'class',86,oHJ,cGJ,gg)
var oNJ=_v()
_(eLJ,oNJ)
var xOJ=function(fQJ,oPJ,cRJ,gg){
var oTJ=_v()
_(cRJ,oTJ)
if(_oz(z,90,fQJ,oPJ,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
return cRJ
}
oNJ.wxXCkey=2
_2z(z,88,xOJ,oHJ,cGJ,gg,oNJ,'detail','index','index')
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,91,oHJ,cGJ,gg)){bMJ.wxVkey=1
}
bMJ.wxXCkey=1
_(tKJ,eLJ)
}
tKJ.wxXCkey=1
return lIJ
}
hEJ.wxXCkey=2
_2z(z,83,oFJ,e,s,gg,hEJ,'seatsPriceDetail','index','sectionName')
}
cDJ.wxXCkey=1
_(xAJ,fCJ)
}
var oBJ=_v()
_(o0I,oBJ)
if(_oz(z,92,e,s,gg)){oBJ.wxVkey=1
var cUJ=_v()
_(oBJ,cUJ)
var oVJ=function(aXJ,lWJ,tYJ,gg){
var b1J=_mz(z,'view',['catchtap',96,'class',1,'data-column',2,'data-no',3,'data-region',4,'data-row',5,'data-section',6,'style',7],[],aXJ,lWJ,gg)
var o2J=_v()
_(b1J,o2J)
if(_oz(z,104,aXJ,lWJ,gg)){o2J.wxVkey=1
var x3J=_v()
_(o2J,x3J)
if(_oz(z,105,aXJ,lWJ,gg)){x3J.wxVkey=1
}
x3J.wxXCkey=1
}
o2J.wxXCkey=1
_(tYJ,b1J)
return tYJ
}
cUJ.wxXCkey=2
_2z(z,95,oVJ,e,s,gg,cUJ,'selectedItem','idx','')
}
xAJ.wxXCkey=1
oBJ.wxXCkey=1
}
b9I.wxXCkey=1
o0I.wxXCkey=1
_(fYI,e8I)
var o4J=_n('view')
_rz(z,o4J,'class',106,e,s,gg)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,107,e,s,gg)){f5J.wxVkey=1
var c6J=_mz(z,'button',['bindtap',108,'class',1,'data-cinemaid',2,'data-seats',3,'data-seqNo',4,'formType',5],[],e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,114,e,s,gg)){h7J.wxVkey=1
}
h7J.wxXCkey=1
_(f5J,c6J)
}
else{f5J.wxVkey=2
}
f5J.wxXCkey=1
_(fYI,o4J)
cZI.wxXCkey=1
cZI.wxXCkey=3
_(xWI,fYI)
oXI.wxXCkey=1
_(hGH,xWI)
oHH.wxXCkey=1
_(fEH,hGH)
}
var o8J=_mz(z,'loading',['bindchange',115,'hidden',1],[],e,s,gg)
_(r,o8J)
var c9J=_mz(z,'loading',['bindchange',117,'hidden',1],[],e,s,gg)
_(r,c9J)
var o0J=_v()
_(r,o0J)
var lAK=_oz(z,120,e,s,gg)
var aBK=_gd(x[0],lAK,e_,d_)
if(aBK){
var tCK=_1z(z,119,e,s,gg) || {}
var cur_globalf=gg.f
o0J.wxXCkey=3
aBK(tCK,tCK,o0J,gg)
gg.f=cur_globalf
}
else _w(lAK,x[0],1,13936)
var eDK=_v()
_(r,eDK)
var bEK=_oz(z,122,e,s,gg)
var oFK=_gd(x[0],bEK,e_,d_)
if(oFK){
var xGK=_1z(z,121,e,s,gg) || {}
var cur_globalf=gg.f
eDK.wxXCkey=3
oFK(xGK,xGK,eDK,gg)
gg.f=cur_globalf
}
else _w(bEK,x[0],1,14005)
var oHK=_v()
_(r,oHK)
var fIK=_oz(z,124,e,s,gg)
var cJK=_gd(x[0],fIK,e_,d_)
if(cJK){
var hKK=_1z(z,123,e,s,gg) || {}
var cur_globalf=gg.f
oHK.wxXCkey=3
cJK(hKK,hKK,oHK,gg)
gg.f=cur_globalf
}
else _w(fIK,x[0],1,14075)
var oLK=_mz(z,'modal',['noCancel',-1,'bindconfirm',125,'confirmText',1,'hidden',2,'title',3],[],e,s,gg)
_(r,oLK)
var cMK=_mz(z,'dynamicModal',['bindclose',129,'clickBid',1,'mvBid',2,'notify',3],[],e,s,gg)
_(r,cMK)
var cFH=_v()
_(r,cFH)
if(_oz(z,133,e,s,gg)){cFH.wxVkey=1
var oNK=_mz(z,'yoda',['bind:yodaevent',134,'id',1,'title',2],[],e,s,gg)
_(cFH,oNK)
}
var lOK=_v()
_(r,lOK)
var aPK=_oz(z,138,e,s,gg)
var tQK=_gd(x[0],aPK,e_,d_)
if(tQK){
var eRK=_1z(z,137,e,s,gg) || {}
var cur_globalf=gg.f
lOK.wxXCkey=3
tQK(eRK,eRK,lOK,gg)
gg.f=cur_globalf
}
else _w(aPK,x[0],1,14636)
_ic(x[3],e_,x[0],e,s,r,gg);
fEH.wxXCkey=1
fEH.wxXCkey=3
cFH.wxXCkey=1
cFH.wxXCkey=3
xCH.pop()
xCH.pop()
oDH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/cinema/seat.wxml'] = [$gwx15_XC_5, './movie/pages/cinema/seat.wxml'];else __wxAppCode__['movie/pages/cinema/seat.wxml'] = $gwx15_XC_5( './movie/pages/cinema/seat.wxml' );
	;__wxRoute = "movie/pages/cinema/seat";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/cinema/seat.js";define("movie/pages/cinema/seat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/objectSpread2"),s=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),o=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var a=[],r=!0,s=!1,i=void 0;try{for(var n,o=e[Symbol.iterator]();!(r=(n=o.next()).done)&&(a.push(n.value),!t||a.length!==t);r=!0);}catch(e){s=!0,i=e}finally{try{!r&&o.return&&o.return()}finally{if(s)throw i}}return a}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")};require("../../scripts/movie.js"),require("../../scripts/user.js");Object.assign;var c,l,d,u=require("../../scripts/movie.js"),h=require("../../scripts/page.js"),f=require("../../vendors/finger.js"),g=require("../../scripts/risk.js"),m=require("../../scripts/utils.js"),p=require("../../scripts/date2.js"),v=require("../../tpls/access-limit.js"),w={},D=[],y=4,T=null,b=null,I=0,S=0,_=0,P=0,k=Z("loading_hidden",!1),N={E:0,N:1,LK:[2,3,4]},x=0,L=!1,O=!1,M=!1,q=0,E=0,R={};function j(){for(var e=w.regions,t=0,a=0,r=0;r<e.length;r++){var s=e[r];t+=s.rowSize,a=a<s.columnSize?s.columnSize:a}var i,n=45*a,o=2*((i=a%2==0?a/2*45-5:(a+1)/2*45-5)-n/2);return{seatHeight:45*t,seatWidth:n=o+n,middleLinePosition:i,seatPaddingRight:o}}function F(e){var t=j(),a=t.seatHeight,r=t.seatWidth;return{seatTop:(a+100)*(1-e.scaleTo)*q/100,seatLeft:(r+100)*(1-e.scaleTo)*E/100}}function B(e){for(var t=e.region,a=e.row,r=e.column,s=0,i=0,n=0;n<w.regions.length;n++){var o=w.regions[n];if(t===o.regionId){for(var c=0;c<o.rows.length;c++){var l=o.rows[c];if(l.rowNum===a){s+=1;for(var d=0;d<l.seats.length;d++){if(l.seats[d].columnId===r){i+=1;break}i+=1}break}s+=1}break}s+=o.rowSize}return{top:45*s,left:45*i}}function C(e,t){var a,r,s=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:[],n=e.data,o=n.seatWidth,c=n.seatHeight,l=n.content;if(0===i.length){var d=l.width,u=l.height;i=[d/2,u/2]}var h=t.scaleTo===t.scaleMin,f=h?t.scaleMax:t.scaleMin;q=i[0]/(o*f)*100,E=i[1]/(c*f)*100,q=(q=q>99?100:q)<0?0:q,E=(E=E>99?100:E)<0?0:E,h?(r=0,a=0):(r=(o-l.width+40)*(q/100),a=(a=(c+205-l.scrollHeight)*(E/100))<0?0:a,r=r<0?0:r),t.scaleFrom=t.scaleTo,t.seatTop=a,t.seatLeft=r,e.setData({gpuSpeed:!1},(function(){e.setData({scaleFrom:t.scaleTo,scaleInfo:t,allowScroll:s,originX:q,originY:E})}))}var G=0;function H(e){var t=e&&e.length;if(t)return e[Math.floor(Math.random()*t)]}function J(e){var t=w,a=t.section,r=t.sections,s=a[e.sectionId],i=w.image,n=i.soldImages,o=i.forbidImages,c=i.forbidCouponImages,l=r.length;if(e.seatStatus===N.N){if("N"===e.seatType)return l>1?s.sectionNormalImage:"";if("L"===e.seatType||"R"===e.seatType)return l>1?s.sectionLoverImage:""}else if(-1!==N.LK.indexOf(e.seatStatus)){if(4===e.seatStatus)return"L"===e.seatType||"R"===e.seatType?H(c):H(o);var d=n.length;if(d&&"N"===e.seatType)return n[x++%d]}return""}function X(e,t){var a,r,s,i,n,o,c=z(),l=c.indexOf(e);t=void 0===t?!e.selected:t,"L"===e.seatType?r=c[l+1]:"R"===e.seatType&&(r=c[l-1]),e.selected=t,e.selected?"N"===e.seatType?(s=w.image,i=s.selectSeatImages,n=s.selectedImages,o="",i.length?o=i[G%i.length].selectImageUrl:n.length&&(o=n[G%n.length]),G++,a=o):a="":a=J(e),e.style=a?"background-image: url(".concat(a,")"):"",r&&(r.selected=t,r.style=a?"background-image: url(".concat(a,")"):"")}function W(e){var t=e.rowNum||e.row,a=e.seatNo||e.no,r=w.regions.filter((function(t){return t.regionId===e.region||t.regionId===e.regionId}));if(0===r.length)return!1;for(var s=0,i=(r=r[0].rows).length;s<i;s++)if(t===r[s].rowNum){for(var n=r[s].seats,o=0;o<n.length;o++)if(a===n[o].seatNo){X(n[o]);break}break}for(var c=0;c<w.regions.length;c++)w.regions[c].regionId===r.regionId&&(w.regions[c].rows=r);return w}function Y(e,t){return t.reduce((function(t,a){return void 0!==e[a]&&(t[a]=e[a]),t}),{})}function $(e){var t,a=w;return function(){return t&&a===w?t:(a=w,t=e())}}var z=$((function(){var e,t;return(e=[]).concat.apply(e,i((t=[]).concat.apply(t,i(w.regions.map((function(e){return e.rows})))).map((function(e){return e.seats.forEach((function(t){t.rowNum=e.rowNum})),e.seats}))))}));var U=$((function(){var e={};return w.regions.forEach((function(t){var a=Y(t,["colSize","rowSize","regionId","regionName"]);t.rows.forEach((function(e){var t=Y(e,["rowId","rowNum"]);e.seats.forEach((function(e){e.columnId&&(t[e.columnId]=e)})),a[e.rowId]=t})),e[t.regionId]=a})),e}));var A=$((function(){return(z()||[]).reduce((function(e,t){return t.seatNo&&(e[t.seatNo]=t),e}),{})}));function Q(e){for(var t=[],a=0;a<e.regions.length;a++)for(var r=e.regions[a].rows,s=0,i=r.length;s<i;s++)for(var n=r[s].seats,o=0;o<n.length;o++)if(n[o].selected&&t.length<=y){var c=e.regions[a],l=c.regionId,d=c.regionName;n[o].regionId=l,n[o].regionName=d,n[o].sectionName=e.section[n[o].sectionId].sectionName,t.push(n[o])}return t}function K(e){return V.apply(this,arguments)}function V(){return(V=s(t().mark((function e(a){var r,s,i,o,c,l,d,h,f;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!((i=a.length)<=0)){e.next=5;break}return e.abrupt("return",Promise.resolve({totalPrice:"",desc:"",seatsPriceDetails:[],seatsPriceDetailsDisplay:!1}));case 5:if(o=a[0],c=o.sectionId,l=o.regionId,0===a.filter((function(e){return e.regionId!==l})).length){e.next=9;break}return n.showToast({title:"请不要选择不同区的座位！",icon:"none",duration:3e3}),e.abrupt("return",{error:"请不要选择不同区的座位！"});case 9:if(0===a.filter((function(e){return e.sectionId!==c})).length){e.next=25;break}return n.showLoading({title:"获取价格中..."}),d=u.page(),e.prev=12,h=u.deviceInfoByQQ(),f={seqNo:d.options.seqNo,channelId:u.channelId,seats:JSON.stringify({count:a.length,list:a}),deviceInfoByQQ:h},e.abrupt("return",u.request().post("/seat/v8/show/prices.json").header({token:u.$user.token}).send(f).host("api").ta().end().then((function(e){if(n.hideLoading(),e.body.success){var t=e.body.data,a=t.seatsPrice,r=a.desc,s=a.totalPrice,i=t.seatsPriceDetails,o=t.seatsPriceDetailsDisplay;return o=0!==i.filter((function(e){return!!e.display})).length,{totalPrice:s,desc:r,seatsPriceDetails:i,seatsPriceDetailsDisplay:o}}throw new Error(e.body.error.message)})).catch((function(e){return n.hideLoading(),n.showToast({title:"网络异常，请重新选座",icon:"none",duration:3e3}),d.reportError({message:"跨区选座获取价格失败 - ".concat(e.message),error:e}),{error:e.message}})));case 18:return e.prev=18,e.t0=e.catch(12),n.hideLoading(),d.reportError({message:"跨区选座获取价格失败 - 脚本错误 - ".concat(e.t0.message),error:e.t0}),e.abrupt("return",{error:e.t0.messsage});case 23:e.next=27;break;case 25:s=w.price[a[0].sectionId],r=s.seatsPrice[i];case 27:return r&&r.totalPrice&&(r.totalPrice=r.totalPrice.replace(/元|￥/,""),r.seatsPriceDetails=s.seatsPriceDetail[i]||{},r.seatsPriceDetails.detail&&r.seatsPriceDetails.detail.forEach((function(e){e.desc=e.desc.map((function(e){return e.replace(/(-)(\d+)/,"$1¥$2")}))})),r.seatsPriceDetails.display&&(r.seatsPriceDetails.sectionName=w.section[a[0].sectionId].sectionName),r.seatsPriceDetailsDisplay=r.seatsPriceDetails.display,r.seatsPriceDetails=[r.seatsPriceDetails]),e.abrupt("return",Promise.resolve(r||{totalPrice:"",desc:"",seatsPriceDetails:[],seatsPriceDetailsDisplay:!1}));case 29:case"end":return e.stop()}}),e,null,[[12,18]])})))).apply(this,arguments)}function Z(e,t){var a={max_selected_hidden:!0,otherday_confirm_hidden:!0,loading_hidden:!0,selectseat_error_hidden:!0,selectseat_error_hidden2:!0,submitOrder_hidden:!0,submitOrder_fail_hidden:!0,goback_slectseats_hidden:!0,max_selected_num:y,scaleRatio:2,migrateCount:P};for(var r in a)if(a.hasOwnProperty(r)&&r===e){a[e]=t;break}return a}function ee(e,t){var a={sideFlag:!0,middleFlag:!0};return a=te(e,t,"left",a),a=te(e,t,"right",a)}function te(e,t,a,r){var s="left"==a?"right":"left";r=r||{sideFlag:!0,middleFlag:!0};var i=ae(e,t,a);if(i&&i.seatStatus===N.N&&!i.selected){var n=ae(i,t,a);if(n&&n.selected)return r.middleFlag&&(r.middleFlag=!1),r;if(!n||-1!==N.LK.indexOf(n.seatStatus)||n.seatStatus===N.E)for(var o=ae(e,t,s);o&&-1===N.LK.indexOf(o.seatStatus)&&o.seatStatus!==N.E;){if(!o.selected)return r.sideFlag&&(r.sideFlag=!1),r;o=ae(o,t,s)}}return r}function ae(e,t,a){for(var r=null,s=[],i=0,n=t.length;i<n;i++)if(t[i].rowId===e.rowId){s=t[i].seats;break}for(var o=0;o<s.length;o++)if("left"===a){if(s[o].seatNo===e.seatNo&&s[o-1]){r=s[o-1];break}}else if(s[o].seatNo===e.seatNo&&s[o+1]){r=s[o+1];break}return r}function re(e){var t={};t.count=e.length,t.list=[];for(var a=0;a<e.length;a++){var s,i=A()[e[a].seatNo];s=r({},i),t.list.push(s)}return t}function se(e){var t={},a=0,r=9;D&&D.length>0&&(r=16),w.notice&&w.notice.length&&(a=5.6);var s=100-r-16-a,i=r;return e&&e.length>0&&(e.length>4?(s=56-a,i=28):(s=62-a,i=22)),t.content={displayHeight:s,height:s*S/100,width:I,scrollHeight:75*S/100},t.footer={displayHeight:i,height:i*S/100,width:I},t}function ie(e){var t=se(e);return r(r({},t),{},{isShowRecommend:!(e.length>0)})}function ne(e,t){var a=ie(t);e.setData(a)}function oe(){var e=se(),t=e.content.width,a=e.content.height,r=j(),s=r.seatWidth,i=r.seatHeight,n=Math.min(a/i,(t-40)/s),o=0,c=0;n=(n=n>1?1:n)<.3?.3:n,s<t&&i<a?(o=n,c=1):(o=n,c=n);var l=F({scaleTo:c});return{scaleFrom:o,scaleTo:c,scaleMin:n,scaleMax:1,seatTop:l.seatTop,seatLeft:l.seatLeft}}var ce={data:{seatData:{},selectedData:[],pageToastData:k,scaleInfo:{scaleTo:1},checkedseats:JSON.stringify({count:0,list:[]}),rowNumberPosition:"absolute",scrollLeft:0,translateX:0,translateY:0,content:{displayHeight:75},footer:{displayHeight:9},seatImgMap:{"可选":"/images/seat-normal.png","不可选":"/images/seat-disabled.png","已选":"/images/seat-selected.png","情侣座":"/images/seat-lover.png"},seatLegend:["","normal","disabled","disabled","forbid","lover","selected"],x:0,y:0,showSide:!0,scrollTop:0,allowScroll:!0,originX:q,originY:E,needDuration:!1,hasShownAuth:!1,isIphoneX:m.isIphoneX(),isIphone:m.isIphone(),myNotify:null},findSelectedSeats:function(e){var r=arguments,i=this;return s(t().mark((function s(){var n,o,c,l,d,u,h,f,g,m,p,v,D,y,T,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=r.length>1&&void 0!==r[1]?r[1]:"",e.length){t.next=3;break}return t.abrupt("return");case 3:return o=U(),c=o[n],w.regions.filter((function(e){return e.regionId===n}))[0].rows,l=e.split("|"),d=w.lastSelectedSeat.selectedSeatType,u=d&&d.split("|"),l.forEach((function(e,t){var r=e.split(":"),s=a(r,2),i=s[0],n=s[1],o=c[i][n];o.seatType=u[t]||"N",o.seatStatus=1,X(o,!0)})),h=Q(w),t.next=14,K(h);case 14:if(f=t.sent,g=f.totalPrice,m=f.desc,p=f.seatsPriceDetails,v=f.seatsPriceDetailsDisplay,!f.error){t.next=26;break}return D=o[n],y=w.lastSelectedSeat.selectedSeatType,T=y&&y.split("|"),l.forEach((function(e,t){var r=e.split(":"),s=a(r,2),n=s[0],o=s[1],c=D[n][o];c.seatType=T[t]||"N",c.seatStatus=1,i.selectSeatItem(c,!1)})),t.abrupt("return",!1);case 26:ne(i,h),b=re(h),i.setData({totalPrice:g,desc:m,seatsPriceDetails:p,seatsPriceDetailsDisplay:v,regions:w.regions,selectedData:h,checkedSeats:JSON.stringify(b)});case 29:case"end":return t.stop()}}),s)})))()},handleSelect:function(e){var a=this;return s(t().mark((function s(){var i,n,o,c,l,d,u,h,f,g,m,p,v,w,D,T,I,S,_,P;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!L&&!a.isMovie){t.next=2;break}return t.abrupt("return");case 2:if(!M){t.next=4;break}return t.abrupt("return");case 4:M=!0,i=e.currentTarget;try{a.stats("b_movie_8vd2v31u_mc",{cinemaid:a.data.cinemaId,custom:{seat_info:i.dataset.no}})}catch(e){}if(n=i.dataset,n.checked,n.user,o=n.seatStatus,-1===N.LK.indexOf(o)&&o!==N.E){t.next=10;break}return t.abrupt("return");case 10:if(c=a,l={},d=W(i.dataset),u=Q(d),!(u.length>y)){t.next=23;break}return d=W(i.dataset),u=Q(d),a.setData({pageToastData:Z("max_selected_hidden",!1)}),b&&clearTimeout(b),b=setTimeout((function(){c.setData({pageToastData:Z("max_selected_hidden",!0)})}),1e3),M=!1,t.abrupt("return",!1);case 23:return t.next=25,K(u);case 25:if(h=t.sent,f=h.totalPrice,g=h.desc,m=h.seatsPriceDetails,p=h.seatsPriceDetailsDisplay,!h.error){t.next=35;break}return W(i.dataset),M=!1,t.abrupt("return");case 35:v=c.data.scaleInfo.scaleTo,w=oe(),D=(w.scaleTo===w.scaleMax||w.scaleTo===v)&&w.scaleMin!==w.scaleMax,w.scaleTo=w.scaleMax,T=F(w),w.seatLeft=T.seatLeft,w.seatTop=T.seatTop,I=ie(u),l=re(u),a.setData(r(r({},I),{},{totalPrice:f,desc:g,seatsPriceDetails:m,seatsPriceDetailsDisplay:p,regions:d.regions,selectedData:u,checkedSeats:JSON.stringify(l)})),D?(S=B(i.dataset),_=S.top,P=S.left,setTimeout((function(){a.isMoving=!0,a.movingTimer=setTimeout((function(){a.isMoving=!1}),600),C(a,w,!0,[P*w.scaleMin,_*w.scaleMin])}),500)):a.setData({scaleInfo:w}),M=!1;case 47:case"end":return t.stop()}}),s)})))()},handleRecommend:function(e){var a=this;return s(t().mark((function s(){var i,n,o,c,u,h,f,g,m,p,v,w,D,y,T,b,I;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:for(i=e.currentTarget,n=JSON.parse(i.dataset.seats),o=i.dataset.remind,u=0;u<n.length;u++)(h=n[u]).regionId=h.sectionId,c=W(h);return f=Q(c),t.next=7,K(f);case 7:if(g=t.sent,m=g.totalPrice,p=g.desc,v=g.seatsPriceDetails,w=g.seatsPriceDetailsDisplay,g.error)for(D=0;D<n.length;D++)(y=n[D]).regionId=y.sectionId,c=W(y);T=re(f),ne(a,f),a.toast(o,1500),(b=a.data.scaleInfo).scaleTo=b.scaleMin,d=0,l=0,I=F(b),b.seatTop=I.seatTop,b.seatLeft=I.seatLeft,a.setData(r({isShowRecommend:!1,regions:c.regions,selectedData:f,totalPrice:m,desc:p,seatsPriceDetails:v,seatsPriceDetailsDisplay:w,checkedSeats:JSON.stringify(T),scaleInfo:b,scaleFrom:b.scaleTo},{translateX:0,translateY:0})),O=!0;case 26:case"end":return t.stop()}}),s)})))()},handleCancelSeat:function(e){var a=this;return s(t().mark((function r(){var s,i,n,o,c,l,d,u,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.currentTarget,i=W(s.dataset),n=Q(i),o=re(n),ne(a,n),t.next=7,K(n);case 7:if(c=t.sent,l=c.totalPrice,d=c.desc,u=c.seatsPriceDetails,h=c.seatsPriceDetailsDisplay,!c.error){t.next=16;break}return W(s.dataset),t.abrupt("return",!1);case 16:a.setData({regions:i.regions,selectedData:n,totalPrice:l,desc:d,seatsPriceDetails:u,seatsPriceDetailsDisplay:h,checkedSeats:JSON.stringify(o)});case 17:case"end":return t.stop()}}),r)})))()},onSubmitOrder:function(e){var t=this;u.user(!0).then((function(){t.submitOrder(e)})).catch((function(){if(!u.$user.isBindMobile){u.isSeatLogining=!0,u.createOrderEvent=e;var a=u.loginPath;5===u.pages().length&&(a=a+"?redirectUrl="+encodeURIComponent("/movie/pages/cinema/seat?"+u.queryStringify(t.options))),u.goto(a)}})),this.stats("b_movie_52m439lf_mc",{movie_id:this.data.seatData.movieId,cinemaid:this.data.cinemaId})},submitOrder:function(e){var t=this,a=Q(w),s=e.target,i=s.dataset.seats,c=s.dataset.seqno;s.dataset.cinemaid;var l=this;if(i){var d,h=!0;if(a.forEach((function(e){var a=e.regionId;d?d!==a&&(t.toast("请不要选择不同区的座位！"),h=!1):d=a})),h){for(var f=JSON.parse(i),m=f.list,p=m.length,v=w.regions.filter((function(e){return e.regionId===d}))[0].rows,D=0;D<p;D++){var y=m[D];if("L"!==y.seatType&&"R"!==y.seatType){var b=ee(y,v);if(!b.middleFlag)return this.setData({pageToastData:Z("selectseat_error_hidden",!1)}),setTimeout((function(){l.setData({pageToastData:Z("selectseat_error_hidden",!0)})}),1e3),!1;if(!b.sideFlag)return this.setData({pageToastData:Z("selectseat_error_hidden2",!1)}),setTimeout((function(){l.setData({pageToastData:Z("selectseat_error_hidden2",!0)})}),1e3),!1}}if(P>0&&p<P)return this.toast("本次改签的座位数不得小于"+P),!1;var I={url:"/createorder/v14/create.json",method:"POST",success:function(e){var t=e.body.data;if(l.setData({pageToastData:Z("submitOrder_hidden",!0)}),t){n.setStorageSync("orderInfo",e.body.data),u._orderInfo=t,l.data.orderId=t.id;var s={url:"../order/buy?orderId="+t.id};if(l.data.migrate&&"orderlist"==l.data.migrate.source&&(s.url+="&source="+l.data.migrate.source),t.notify){var i=r({},t.notify),o=s.url.replace("..","/movie/pages");i.jumpUrl="".concat(i.jumpUrl,"&from=mtwxapp&page=page_seat&token=").concat(u.$user.token,"&success_url=").concat(encodeURIComponent(o)),l.setData({myNotify:i})}else u.goto(s.url);var c=l.data.seatData.sections,d=a[0].sectionId,h=!!a.filter((function(e){return e.sectionId!==d})).length,f=+(c.length>1);l.stats("order","b_movie_c7zw1ved_bo",{order_id:t.id,custom:{show_id:l.options.seqNo,seq_no_type:f,seq_user_type:+h}})}else l.reportError({message:"下单请求未返回orderInfo"})},failure:function(e){var t=e&&e.res&&e.res.data.error,a=t?t.message:"抱歉，您的座位已被其他用户选中，请重新选择";if(l.setData({pageToastData:Z("submitOrder_hidden",!0)}),t){401===t.code&&(u.logout(),u.handleInvalidToken());var r=19e6===t.code&&t.attach;return r?(l.accessLimit.onConfirm=l.render.bind(this,!0),l.accessLimit.render(r),void l.accessLimit.show()):(l.setData({pageToastData:Z("submitOrder_fail_hidden",!1),orderErrorMsg:a}),void(-1===[105210,105103].indexOf(t.code)&&l.reportError({message:"核心业务-创建订单失败-".concat(t.message),error:t})))}l.handleError(e)}};f.list=f.list.map((function(e){var t=r(r({},e),{},{type:e.seatType,sectionName:w.section[e.sectionId].sectionName});return delete t.seatType,t}));var S={channelId:u.channelId,clientType:"wechat_small_program",migrate:JSON.stringify(this.data.migrate),orderSource:"movie",seats:JSON.stringify(f),seqNo:c,originalPrice:this.data.totalPrice},_=new Promise((function(t){g.params(e,t)}));this.setData({pageToastData:Z("submitOrder_hidden",!1)}),T&&clearTimeout(T),T=setTimeout((function(){Promise.all([_,u.uuid()]).then((function(e){var t=o(e,2),a=t[0],r=t[1];S.deviceInfoByQQ=JSON.stringify({identityInfo:{appid:u.appId||"wxde8ac0a21135c07d",openid:u.$user?u.$user.openId:""},user_type:"wx",wechatRiskParams:JSON.stringify(a)}),I.url+=(~I.url.indexOf("?")?"&":"?")+"uuid="+encodeURIComponent(r),function(e,t){var a=e.url,r=e.success,s=e.failure;Object.keys(t).forEach((function(e){void 0===t[e]&&delete t[e]})),u.request().post(a).header({"content-type":"application/x-www-form-urlencoded","x-need-ip":"1","X-Requested-With":"wxapp",token:u.$user.token}).send(t).host("api").ta().end().then((function(e){"function"==typeof r&&r(e)})).catch((function(e){"function"==typeof s&&s(e)}))}(I,S)}))}),500)}}},maxSelectedChange:function(){this.setData({pageToastData:Z("max_selected_hidden",!0)})},loadingChange:function(){this.setData({pageToastData:Z("loading_hidden",!0)})},confirmDesc:function(){this.setData({pageToastData:Z("otherday_confirm_hidden",!0)})},confirmSelect:function(){this.setData({pageToastData:Z("otherday_confirm_hidden",!0)})},doNothing:function(){},val_cid:"c_movie_rov48j2o",onLoad:function(e){this.accessLimit=new v({page:this}),this.options=e,ce.val_val={cinemaid:e.cinemaId,custom:{show_id:e.seqNo}};var t=this;R={scrollTop:0,scrollLeft:0},!u.isInit&&u.init(),g.params(),this.finger=new f({pinch:function(e){L=!0,l=l||e.scale;var a=d;if(e.scale>l)d=1;else{if(!(e.scale<l))return;d=0}var r=oe();if(r.scaleTo=d?r.scaleMax:r.scaleMin,r.scaleTo!==t.data.scaleFrom&&r.scaleMax!==r.scaleMin&&a!==d){var s=F(r);r.seatTop=s.seatTop,r.seatLeft=s.seatLeft;var i=e.touches[0].clientX,n=e.touches[0].clientY,o=e.touches[1].clientX,c=e.touches[1].clientY,u=R,h=u.scrollLeft,f=u.scrollTop;C(t,r,!1,[(i+o)/2-40+(h=h||0),(n+c)/2-75+(f=f||0)])}},touchStart:function(){null},touchEnd:function(){l=null,d=null,[],setTimeout((function(){L=!1}),500)}}),n.getSystemInfo({success:function(e){I=e.windowWidth,S=e.windowHeight,_=e.pixelRatio,t.setData({ratio:_,scaleFrom:"0.1"})},fail:function(){},complete:function(){}}),this.render(),e.sourceOrderId?(P=e.seatCount,this.setData({migrate:{migrateTarget:!0,sourceOrderId:e.sourceOrderId,source:e.source}})):P=0},render:function(t){var a=this,s=this;u.request().post("/seat/v8/show/seats.json").query({seqNo:this.options.seqNo,channelId:u.channelId,uuid:u.$uuid}).header({token:u.$user.token}).host("api").decrawler().then((function(e){return e})).catch((function(e){throw a.loading(!1),a.handleError(e),e})).then((function(s){var o,c=s.body,l=c.data,d=c.success,h=c.error;if(!d)return a.loading(!1),void n.showModal({content:h.message,showCancel:!1,success:function(e){e.confirm&&u.goto(-1)}});for(var f in o={},Object.keys(l).forEach((function(t){"price"!==t&&(l[t]&&"object"===e(l[t])?Object.keys(l[t]).forEach((function(e){return o[e]=l[t][e]})):o[t]=l[t])})),(w=o).defaultReminder&&!t&&n.showModal({content:w.defaultReminder,confirmText:"知道了",confirmColor:"#F03D37",showCancel:!1}),w.sections=[],w.section)w.section.hasOwnProperty(f)&&w.sections.push(w.section[f]);var g=w.lastSelectedSeat,m=g.selectedSeats,v=g.selectedRegionId;if(w.sections.length>1){var T=u.get("hasShownGuide"),b=!1;w.sections.sort((function(e,t){return e.sectionPrice!==t.sectionPrice&&(b=!0),e.index-t.index})),!T&&b&&0===m.length?a.showGuideBlacker=!0:a.showGuideBlacker=!1}w.price=l.price;var I=w.defaultReminder,S=!1;if(I){var _=I.indexOf("{"),P=I.indexOf("}");w.beforeRemindTime=I.substr(0,_),w.afterRemindTime=I.substr(P+1),w.remindTime=I.substring(_+1,P),S=!0}if(w.notice&&w.notice.length){var k,N=n.getSystemInfoSync();k=N.windowWidth<=320?22:N.windowWidth>=414?27:24,w.noticeMaxLength=k}D=[];var x=w.recommendation;if(x.isShowRecommendation){var L=x.bestRecommendation;for(var O in L)L.hasOwnProperty(O)&&L[O]&&0!==Object.keys(L[O]).length&&D.push(L[O])}for(var M=0;M<D.length;M++){for(var q=D[M].seats,E=0,R=q.length;E<R;E++)if(q[E].rowId&&q[E].columnId){for(var F,B=q[E].rowId,C=q[E].columnId,G=w.regions.filter((function(e){return e.regionId===q[E].sectionId}))[0].rows.filter((function(e){return e.rowId===B}))[0],H=0;H<G.seats.length&&(!G.seats[H].columnId||G.seats[H].columnId!==C);)H++;F=G.seats[H],q[E].seatNo=F.seatNo,q[E]=q[E]}D[M].seats=JSON.stringify(q),D[M].count=q.length}y=w.buyNumLimit?w.buyNumLimit:4;var X=Math.min(y,5);D=(D=D.sort((function(e,t){return e.count>t.count?1:e.count===t.count?0:-1})).slice(0,X)).filter((function(e){return e.count>0}));var W=w.regions.map((function(e){return e.colSize}));Math.max.apply(Math,i(W));var Y=Z("loading_hidden",!0);Y=Z("otherday_confirm_hidden",!w.desc);var $=oe(),z=se(),U=z.content,A=z.footer,K=j(),V=K.seatHeight,ee=K.seatWidth,te=K.middleLinePosition,ae=K.seatPaddingRight,re=function(e){var t=(e.containerInfo||se()).content,a=j().seatWidth;return{translateX:(a*=e.scaleTo)>t.width?(a+50-t.width)/2:0,translateY:0}}({containerInfo:z,scaleTo:$.scaleTo});w.showDateText=new p(w.showDate).toString("E M月d日"),w.watermark=w.watermark.replace("w.h/","");var ie=!0;w.regions.forEach((function(e){e.rows.forEach((function(e){e.seats.forEach((function(e){1===e.seatStatus&&(ie=!1);var t=J(e);e.style=t?"background-image: url(".concat(t,")"):""}))}))})),a.setData(r({cinemaId:l.cinema.cinemaId,footer:A,content:U,regions:w.regions,seatData:w,showRemind:S,recommendSeats:D,isShowRecommend:D.length>0,selectedData:Q(w),pageToastData:Y,seatPaddingRight:ae,middleLinePosition:te,hallHeight:18*$.scaleTo,seatWidth:ee,seatHeight:V,show:l.show,scaleFrom:$.scaleTo,scaleInfo:$},re));var ne=u.get("hasShownLayer");w.showLayer&&!ne&&0===m.length?(a.setData({showLayer:!0,showGuideBlacker:a.showGuideBlacker}),u.set("hasShownLayer",!0)):(a.setData({showGuideBlacker:a.showGuideBlacker}),a.hideLayer()),a.findSelectedSeats(m,v),n.setNavigationBarTitle({title:w.cinemaName}),setTimeout((function(){S=!1,a.setData({showRemind:S})}),5e3),ie&&n.showModal({title:"该场次已售完",content:"请选择其他场次",showCancel:!1,confirmText:"知道了",success:function(){n.navigateBack()}})})).catch((function(e){if(e.res&&e.res.data.error){s.setData({pageToastData:Z("loading_hidden",!0)});var t=v.getAttachFromError(e);return t?(a.accessLimit.onConfirm=a.render.bind(a),a.accessLimit.render(t),void a.accessLimit.show()):(s.toast(e.res.data.error.message,3e3),void(s.backTimer=setTimeout((function(){n.navigateBack()}),3e3)))}a.reportError({message:"核心业务-座位图渲染错误",error:{message:e.message,stack:e.stack}})}))},onReady:function(){},onShow:function(){},onHide:function(){clearTimeout(this.backTimer),x=0,G=0},onUnload:function(){k={max_selected_hidden:!0,otherday_confirm_hidden:!0,loading_hidden:!0,selectseat_error_hidden:!0,selectseat_error_hidden2:!0,submitOrder_hidden:!0,submitOrder_fail_hidden:!0,goback_slectseats_hidden:!0},q=0,E=0,this.setData({pageToastData:k,originX:q,originY:E}),clearTimeout(this.backTimer),clearTimeout(this.movingTimer),x=0,G=0},touchstart:function(e){this.finger.start(e)},touchmove:function(e){this.finger.move(e)},touchend:function(e){this.finger.end(e)},touchcancel:function(e){this.finger.cancel(e)},scroll:function(e){var t=this;R=e.detail,O?(O=!1,this.data.showSide||this.setData({showSide:!0})):(this.data.showSide&&this.setData({showSide:!1}),c&&clearTimeout(c),c=setTimeout((function(){t.setData({scrollTop:R.scrollTop,showSide:!0,gpuSpeed:!0})}),200))},onShareAppMessage:function(){var e=this.options.showDate.split("-"),t=this.data.seatData.showTime;return{title:"《".concat(w.movieName,"》 ").concat(e[1],"月").concat(e[2],"日 ").concat(t,"场次座位图"),path:"movie/pages/cinema/seat?".concat(u.shareParams(this.options))}},setOrigin:function(){var e=this,t=Object.assign({},this.data.scaleInfo),a=this.data.scaleInfo;a.seatTop=0,a.seatLeft=0,q=E=0,this.setData({allowScroll:!0}),R={scrollTop:t.seatTop,scrollLeft:t.seatLeft},setTimeout((function(){e.setData({scaleInfo:a,originX:q,originY:E,translateX:t.seatLeft,translateY:t.seatTop,scrollTop:t.seatTop,gpuSpeed:!0},(function(){e.isMoving=!1}))}),50),O=!0},hideGuide:function(){this.setData({showGuide:!1,showGuideBlacker:!1})},hideLayer:function(){this.setData({showLayer:!1,showGuide:this.showGuideBlacker}),this.showGuideBlacker&&u.set("hasShownGuide",!0)},showPriceDetail:function(){this.setData({showPriceDetail:!0}),this.stats("b_movie_f1cdqh4t_mc")},hidePriceDetail:function(){this.setData({showPriceDetail:!1})},showNotice:function(){w.showNotice=!w.showNotice;var e=se().content;this.setData({seatData:w,content:e})},closeDynamicModal:function(){this.setData({myNotify:null})}};h(ce);
},{isPage:true,isComponent:true,currentFile:'movie/pages/cinema/seat.js'});require("movie/pages/cinema/seat.js");$gwx15_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_6 || [];
function gz$gwx15_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'goods']],[[7],[3,'dealBrief']]])
Z([a,[3,'mt-'],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonex'],[1,'']]])
Z([3,'mt-panel mt-panel-top mt-header-panel'])
Z([[9],[[10],[[7],[3,'dealBrief']]],[[8],'hideBuyBtn',[1,1]]])
Z([3,'deal-item'])
Z([[10],[[7],[3,'goods']]])
Z([3,'refund-tags'])
Z([3,'mt-panel mt-order-panel'])
Z([[6],[[6],[[7],[3,'promotionInfo']],[3,'activityPriceInfo']],[3,'activityId']])
Z([[6],[[7],[3,'promotionInfo']],[3,'priceCells']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'cellType']],[1,1]])
Z([3,'discountCard'])
Z([[7],[3,'discountCardPromotionId']])
Z([3,'mt-discount-card mt-panel-list-item'])
Z([[2,'==='],[[7],[3,'discountCardStatus']],[1,1]])
Z([[7],[3,'discountCardReduceMoney']])
Z([[2,'&&'],[1,false],[[2,'==='],[[7],[3,'discountCardStatus']],[1,2]]])
Z([[10],[[6],[[7],[3,'promotionInfo']],[3,'discountCardPriceInfo']]])
Z(z[11])
Z([[6],[[7],[3,'modal']],[3,'snackDiscountModal']])
Z([3,'hideSnackDiscountModal'])
Z([[6],[[7],[3,'modal']],[1,'overlay-snackDiscountModal']])
Z([3,'doNothing'])
Z([3,'mt-voucher'])
Z(z[19])
Z([[6],[[7],[3,'voucherList']],[3,'length']])
Z([[7],[3,'voucherList']])
Z([3,'code'])
Z([3,'onTapVoucherItem'])
Z([3,'mt-coupon-item mt-flex'])
Z([[6],[[7],[3,'item']],[3,'code']])
Z([[6],[[7],[3,'item']],[3,'selected']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'tag']],[1,1]])
Z([[6],[[7],[3,'modal']],[3,'dealDetailModal']])
Z([3,'hideDealDetailModal'])
Z([[6],[[7],[3,'modal']],[1,'overlay-dealDetailModal']])
Z(z[22])
Z([3,'mt-deal-detail-modal mt-flex mt-flex-column'])
Z(z[33])
Z([3,'mt-detail-content'])
Z(z[5])
Z([3,'pack-panel'])
Z(z[5])
Z([3,'notice-panel'])
Z([3,'messageModalHandler'])
Z([3,'知道了'])
Z([[2,'!'],[[7],[3,'isShowMessageModal']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_6=true;
var x=['./movie/pages/goods/buy.wxml','_refund-tags.wxml','../../tpls/deal.wxml','_pack.wxml','_notice.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
d_[x[0]]["discountCard"]=function(e,s,r,gg){
var z=gz$gwx15_XC_6_1()
var b=x[0]+':discountCard'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/goods/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,12,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',13,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
var cF=_v()
_(oD,cF)
if(_oz(z,15,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,16,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_6_1()
var oTK=e_[x[0]].i
var xUK=e_[x[0]].j
_ai(oTK,x[1],e_,x[0],1,1)
_ai(oTK,x[2],e_,x[0],1,35)
_ai(oTK,x[3],e_,x[0],1,72)
_ai(oTK,x[4],e_,x[0],1,99)
var oVK=_v()
_(r,oVK)
if(_oz(z,0,e,s,gg)){oVK.wxVkey=1
var fWK=_n('view')
_rz(z,fWK,'class',1,e,s,gg)
var oZK=_n('view')
_rz(z,oZK,'class',2,e,s,gg)
var c1K=_v()
_(oZK,c1K)
var o2K=_oz(z,4,e,s,gg)
var l3K=_gd(x[0],o2K,e_,d_)
if(l3K){
var a4K=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
c1K.wxXCkey=3
l3K(a4K,a4K,c1K,gg)
gg.f=cur_globalf
}
else _w(o2K,x[0],1,277)
var t5K=_v()
_(oZK,t5K)
var e6K=_oz(z,6,e,s,gg)
var b7K=_gd(x[0],e6K,e_,d_)
if(b7K){
var o8K=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
t5K.wxXCkey=3
b7K(o8K,o8K,t5K,gg)
gg.f=cur_globalf
}
else _w(e6K,x[0],1,379)
_(fWK,oZK)
var x9K=_n('view')
_rz(z,x9K,'class',7,e,s,gg)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,8,e,s,gg)){o0K.wxVkey=1
}
var fAL=_v()
_(x9K,fAL)
var cBL=function(oDL,hCL,cEL,gg){
var lGL=_v()
_(cEL,lGL)
if(_oz(z,10,oDL,hCL,gg)){lGL.wxVkey=1
}
lGL.wxXCkey=1
return cEL
}
fAL.wxXCkey=2
_2z(z,9,cBL,e,s,gg,fAL,'item','index','')
var aHL=_v()
_(x9K,aHL)
var tIL=_oz(z,18,e,s,gg)
var eJL=_gd(x[0],tIL,e_,d_)
if(eJL){
var bKL=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
aHL.wxXCkey=3
eJL(bKL,bKL,aHL,gg)
gg.f=cur_globalf
}
else _w(tIL,x[0],1,2114)
o0K.wxXCkey=1
_(fWK,x9K)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,19,e,s,gg)){cXK.wxVkey=1
var oLL=_mz(z,'view',['bindtap',20,'style',1],[],e,s,gg)
var xML=_mz(z,'view',['catchtap',22,'class',1,'style',2],[],e,s,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,25,e,s,gg)){oNL.wxVkey=1
var fOL=_v()
_(oNL,fOL)
var cPL=function(oRL,hQL,cSL,gg){
var lUL=_mz(z,'view',['bindtap',28,'class',1,'data-code',2,'data-selected',3],[],oRL,hQL,gg)
var aVL=_v()
_(lUL,aVL)
if(_oz(z,32,oRL,hQL,gg)){aVL.wxVkey=1
}
aVL.wxXCkey=1
_(cSL,lUL)
return cSL
}
fOL.wxXCkey=2
_2z(z,26,cPL,e,s,gg,fOL,'item','index','code')
}
else{oNL.wxVkey=2
}
oNL.wxXCkey=1
_(oLL,xML)
_(cXK,oLL)
}
var hYK=_v()
_(fWK,hYK)
if(_oz(z,33,e,s,gg)){hYK.wxVkey=1
var tWL=_mz(z,'view',['bindtap',34,'style',1],[],e,s,gg)
var eXL=_mz(z,'view',['catchtap',36,'class',1,'style',2],[],e,s,gg)
var bYL=_n('view')
_rz(z,bYL,'class',39,e,s,gg)
var oZL=_v()
_(bYL,oZL)
var x1L=_oz(z,41,e,s,gg)
var o2L=_gd(x[0],x1L,e_,d_)
if(o2L){
var f3L=_1z(z,40,e,s,gg) || {}
var cur_globalf=gg.f
oZL.wxXCkey=3
o2L(f3L,f3L,oZL,gg)
gg.f=cur_globalf
}
else _w(x1L,x[0],1,5137)
var c4L=_v()
_(bYL,c4L)
var h5L=_oz(z,43,e,s,gg)
var o6L=_gd(x[0],h5L,e_,d_)
if(o6L){
var c7L=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
c4L.wxXCkey=3
o6L(c7L,c7L,c4L,gg)
gg.f=cur_globalf
}
else _w(h5L,x[0],1,5185)
_(eXL,bYL)
_(tWL,eXL)
_(hYK,tWL)
}
cXK.wxXCkey=1
hYK.wxXCkey=1
_(oVK,fWK)
}
var o8L=_mz(z,'modal',['noCancel',-1,'bindconfirm',44,'confirmText',1,'hidden',2],[],e,s,gg)
_(r,o8L)
_ic(x[5],e_,x[0],e,s,r,gg);
oVK.wxXCkey=1
oTK.pop()
oTK.pop()
oTK.pop()
oTK.pop()
xUK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/buy.wxml'] = [$gwx15_XC_6, './movie/pages/goods/buy.wxml'];else __wxAppCode__['movie/pages/goods/buy.wxml'] = $gwx15_XC_6( './movie/pages/goods/buy.wxml' );
	;__wxRoute = "movie/pages/goods/buy";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/goods/buy.js";define("movie/pages/goods/buy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(e[i]=o[i])}return e},o=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var o=[],i=!0,n=!1,a=void 0;try{for(var r,s=e[Symbol.iterator]();!(i=(r=s.next()).done)&&(o.push(r.value),!t||o.length!==t);i=!0);}catch(e){n=!0,a=e}finally{try{!i&&s.return&&s.return()}finally{if(n)throw a}}return o}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")};var i=require("../../scripts/global.js"),n=require("../../scripts/risk.js"),a=require("../../scripts/modal.js"),r=require("../../scripts/page.js");require("../../scripts/movie.js"),require("../../scripts/user.js"),r({data:{goods:null,amount:1,subtractDisabled:!0,addDisabled:!1,hasShownAuth:!1},onLoad:function(e){var t=this;this.options=e,!i.isInit&&i.init(),i.user(!0).then((function(){t.updateCode(),t.fetchGoods(),t.fetchMobile().then((function(e){t.setData({mobile:e})})).catch((function(){})),a(t,{dealDetailModal:{},snackDiscountModal:{}})})).catch((function(){if(!i.$user.isBindMobile){var e=i.loginPath;5===i.pages().length&&(e=e+"?redirectUrl="+encodeURIComponent("/movie/pages/goods/buy?"+i.queryStringify(t.options))),i.goto(e)}}))},fetchGoods:function(){var e=this,t=this.options,o=t.dealId,n=t.cinemaId,a=!!n||!!(""+n).trim(),r={uuid:i.$uuid,dealId:o,channelId:i.channelId,userid:i.$user.userId,ci:i.$location&&i.$location.city?i.$location.city.id:1};a&&(r.cinemaId=n);var s=i.request().get("/hostproxy/goods/queryDealById.json").header("token",i.$user.token).header("x-host","http://maoyanapi.vip.sankuai.com").query(r).end().then((function(t){if(t.body&&t.body.success){var o=t.body.data.dealDetail;return o.imageUrl=i.img(o.imageUrl,750,398),o.price=i.price(o.price),o.value=i.price(o.value),o.promotionPrice=i.price(o.promotionPrice),o.secondTitleCut=!o.secondTitle||o.secondTitle.length<=52?o.secondTitle:o.secondTitle.slice(0,50)+"...",o.menus&&o.menus.forEach((function(e){e.items&&e.items.forEach((function(e){e.nameCut=e.name.length<=38?e.name:e.name.slice(0,36)+"..."}))})),e.setData({goods:o}),t.body.data}})).catch((function(t){e.data.goods?e.handleError(t):e.handleError(t,!0)}));return this.loading(!0),s.then((function(){return e.fetchPreOrder()})).catch((function(){})).then((function(){e.loading(!1)})),s},fetchPreOrder:function(){var e=this,t=this.options,o=t.dealId,n=t.cinemaId,a=i.$user,r=a.token,s=a.mobile,c=this.data.goods,d=c.promotionId,u=c.category,l=c.price;return i.request().post("/proxy/gprice/preOrder.json").header({token:r,"x-host":"http://maoyanapi.vip.sankuai.com","x-ta":1}).query({uuid:i.$uuid,dealId:o,cinemaId:n,promotionId:d,category:u,price:l,channelId:i.channelId,withDiscountCard:1,ci:i.$location&&i.$location.city?i.$location.city.id:1,clientType:i.clientType,mobile:s,voucherList:[],needRecommend:!0}).end().then((function(t){e.updatePrice(t.body.data)})).catch((function(t){e.handleError(t,!0)}))},fetchMobile:function(){return i.$user.mobile?Promise.resolve(i.$user.mobile):i.request().get("/profile?token="+i.$user.token).end().then((function(e){if(e.body&&e.body.mobile)return Promise.resolve(e.body.mobile);throw Promise.reject(Error("fail to get mobile"))}))},fetchCalPrice:function(e,t){var o=this,n=i.$user,a=n.token,r=(n.userId,n.mobile),s=this.options,c=s.dealId,d=s.cinemaId,u=this.data.goods,l=u.promotionId,h=u.category,f=u.price,p=this.data,m=p.amount,y=p.promotionInfo;return i.request().get("/proxy/gprice/goodsPrice.json").header({token:a,"x-host":"http://maoyanapi.vip.sankuai.com","x-ta":1}).query({uuid:i.$uuid,dealId:c,quantity:m,promotionId:l,category:h,price:f,channelId:i.channelId,cinemaId:d,withDiscountCard:this.withDiscountCard,discountCardPromotionId:y.discountCardPriceInfo.discountCardPromotionId,ci:i.$location&&i.$location.city?i.$location.city.id:1,clientType:i.clientType,mobile:r,voucherList:this.selectedVoucherList||[],needRecommend:!t}).end().then((function(t){var i=t.body,n=i.data,a=i.errMsg;if(a)o.toast(a);else{var r=n.promotionInfo,s=r.activityPriceInfo,c=r.priceText;1===s.withoutPromotionQuantity&&e&&c&&o.toast(c),o.updatePrice(n)}}))},updatePrice:function(e){var t;e.dealBrief=((t=e.dealBrief).price=Number(t.originPrice),t),e.amount=e.pricePackage.quantity;var o=e.promotionInfo,i=o.priceCells,n=o.discountCardPriceInfo,a=i[0],r=a.chosenVoucher,s=a.availableList;e.voucherList=s,e.voucherList.forEach((function(e){r.filter((function(t){return t.code===e.code})).length?e.selected=1:e.selected=0})),this.withDiscountCard=n.withDiscountCard,this.selectedVoucherList=r,n.discountCardReduceMoney=Number(n.discountCardReduceMoney),this.setData(e)},updateCode:function(){var t=this;delete this.data.code,i.wx2promiseify(e.login).then((function(e){t.setData({code:e.code})}))},onSwitchDiscountCard:function(e){this.withDiscountCard=e.detail.value,this.fetchCalPrice()},onAdd:function(){var t=this;this.data.addDisabled||(this.setData({amount:this.data.amount+1}),this.updateActionStatus(),e.showToast({title:"正在请求数据",icon:"loading",mask:!0}),this.fetchCalPrice(!0).catch(this.handleError).then((function(){t.loading(!1)})))},onSubtract:function(){var t=this;this.data.subtractDisabled||(this.setData({amount:this.data.amount-1}),this.updateActionStatus(),e.showToast({title:"正在请求数据",icon:"loading",mask:!0}),this.fetchCalPrice().catch(this.handleError).then((function(){t.loading(!1)})))},onSubmit:i.noRepeatPromise((function(a){var r=this;this.stats("b_hw48qfi1");var s=this.options.cinemaId,c=this.options.poiId,d=this.data,u=d.amount,l=d.goods,h=(d.cinemaInfoList,d.mobile),f=d.allNeedPay,p=d.promotionInfo,m=p.discountCardPriceInfo,y=p.activityPriceInfo,g=p.priceCells[0].chosenVoucher,v=new Promise((function(e){n.params(a,e)}));return Promise.all([v]).then((function(e){var t=o(e,1)[0];return i.request().post("/hostproxy/trade/submitSellOrder.json").header("token",i.$user.token).header("content-type","application/x-www-form-urlencoded").header("x-host","http://maoyanapi.vip.sankuai.com").query({userid:i.$user.userId,client:"iphone",uuid:i.$uuid||i.$user.openId}).send({userPhone:h||void 0,dealList:JSON.stringify([{dealId:l.dealId,quantity:u,promotionId:r.data.promotionInfo&&y.activityId||0}]),cinemaId:s||0,poiId:c||0,payMoney:f,openid:i.$user.openId,channelId:i.channelId,clientType:"wechat_small_program",ci:i.$location&&i.$location.city?i.$location.city.id:1,wxAppId:i.appId,deviceInfoByQQ:i.deviceInfoByQQ(t),useDiscountCard:m.withDiscountCard,goodsVouchers:JSON.stringify(g)}).end()})).then((function(o){if(o.body.success){i.$user.mobile||i.setMobile(h);var n=o.body.data,a=n.priceChangeTips,s=(n.needPayMoney,n.url),c=n.disOrderId,d=n.payCode,u=n.payType,l=n.fallBackStatus;u=n.payType;if(503!==l){if(r.stats("order","b_eizxwi6g",{orderId:c}),d&&g(c),s){if(s=JSON.parse(s),"h5cashier"===u){var f="https://npay.meituan.com/i/cashier/show/index?auth=v2&token="+i.$user.token+"&tradeno="+s.tradeNo+"&pay_token="+s.payToken+"&nb_uuid="+i.$uuid+"&pay_success_url="+encodeURIComponent("/movie/pages/goods/order-result?disOrderId="+c);return void i.goto(f)}return new Promise((function(o){var i=t({},s,{success:function(){g(c)},complete:function(t){function i(){e.hideToast(),o(t)}t.errMsg&&-1!==t.errMsg.indexOf("cancel")?(e.showToast({title:"订单取消中",icon:"loading",duration:1e4}),r.cancelOrder(c).then((function(t){var o=t.body,n=o.data;o.success?setTimeout(i,n.sleepMsec||100):(i(),e.showModal({content:"支付失败，可前往订单中心继续支付",showCancel:!1,confirmText:"知道了"}))})).catch((function(e){i(),r.handleError(e)}))):o(t)}});a?r.message(a,(function(){e.requestPayment(i)})):e.requestPayment(i)}))}}else e.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1})}else{var p=o.body,m=p.errCode,y=p.errMsg;m&&1e4===m?e.showModal({content:y,showCancel:!1,confirmText:"知道了",success:function(){r.fetchCalPrice()}}):r.toast(o.body.errMsg||"服务器异常，请稍后再试")}function g(t){e.redirectTo({url:"./order-result?disOrderId="+t})}})).catch((function(e){r.fetchCalPrice(),r.handleError(e)}))})),onTapModifyMobile:function(){this.setData({inputFocus:!1}),this.setData({inputFocus:!0})},onTapVoucherItem:function(e){var t=e.currentTarget.dataset,o=t.code,i=t.selected,n=this.data.promotionInfo.priceCells[0],a=n.chosenVoucher,r=n.availableList.filter((function(e){return e.code===o}))[0];if(i)this.selectedVoucherList=a.filter((function(e){return e.code!==o}));else{if(!r.showUseful)return void(r.unUsefulReason&&this.toast(r.unUsefulReason));if(r){var s=r.code,c=r.source;this.selectedVoucherList=[].concat(function(e){if(Array.isArray(e)){for(var t=0,o=Array(e.length);t<e.length;t++)o[t]=e[t];return o}return Array.from(e)}(a),[{code:s,source:c}])}}this.fetchCalPrice(!1,!0)},bindInput:function(e){this.setData({mobile:e.detail.value})},showSnackDiscountModal:function(){this.snackDiscountModal.show()},hideSnackDiscountModal:function(){this.snackDiscountModal.hide()},showDealDetailModal:function(){this.dealDetailModal.show()},hideDealDetailModal:function(){this.dealDetailModal.hide()},updateActionStatus:function(){var e=this.data.amount,t=this.data.goods;this.setData({subtractDisabled:e<=1,addDisabled:e>=Math.min(t.maxNumberPerOrder,t.maxNumberPerMobile,t.maxNumberPerUser)})},message:function(e,t){var o=this;this.messageModalHandler=function(){o.setData({message:"",isShowMessageModal:!1}),t&&t()},this.setData({message:e,isShowMessageModal:!0})},cancelOrder:function(e){var t=i.$user,o=t.userId,n=t.token;return i.request().get("/hostproxy/ordercenter/release.json").header({"x-host":"http://maoyanapi.vip.sankuai.com"}).query({orderId:e,userId:o,token:n}).end()},formSubmit:function(){},doNothing:function(){}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/goods/buy.js'});require("movie/pages/goods/buy.js");$gwx15_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_7 || [];
function gz$gwx15_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'order']])
Z([3,'mt-panel mt-order-pack-panel'])
Z([3,'onPreviewImage'])
Z([[6],[[6],[[7],[3,'order']],[3,'deal']],[3,'imageUrl']])
Z([3,'aspectFill'])
Z(z[3])
Z([[8],'refundTag',[[6],[[7],[3,'order']],[3,'tags']]])
Z([3,'refund-tags'])
Z([[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'fixStatus']],[1,1]])
Z([[6],[[6],[[7],[3,'order']],[3,'coupons']],[3,'length']])
Z([[6],[[7],[3,'order']],[3,'coupons']])
Z([[2,'=='],[[7],[3,'index']],[1,0]])
Z([a,[3,'mt-panel-content mt-hide-bottom-border mt-'],[[2,'?:'],[[2,'!='],[[6],[[7],[3,'item']],[3,'status']],[1,0]],[1,'gray-filter'],[1,'']]])
Z([[7],[3,'isFastMeal']])
Z([3,'mt-fastmeal-code-container'])
Z([[7],[3,'showCouponCode']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'showQrcode']]],[[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'refundStatus']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'refundStatus']],[1,1]]]])
Z(z[11])
Z(z[16])
Z([[6],[[7],[3,'item']],[3,'showQrcode']])
Z([a,[3,'https://wx.maoyan.com/qr?text\x3d'],[[6],[[7],[3,'item']],[3,'code']]])
Z([[2,'!'],[[6],[[6],[[7],[3,'order']],[3,'order']],[3,'payStatus']]])
Z([[10],[[7],[3,'order']]])
Z([3,'pack-panel'])
Z(z[22])
Z([3,'notice-panel'])
Z([[8],'cinema',[[6],[[6],[[7],[3,'order']],[3,'cinemas']],[1,0]]])
Z([3,'cinema-panel'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_7=true;
var x=['./movie/pages/goods/order-detail.wxml','_pack.wxml','_notice.wxml','_cinema.wxml','_refund-tags.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_7_1()
var a0L=e_[x[0]].i
var tAM=e_[x[0]].j
_ai(a0L,x[1],e_,x[0],1,1)
_ai(a0L,x[2],e_,x[0],1,28)
_ai(a0L,x[3],e_,x[0],1,57)
_ai(a0L,x[4],e_,x[0],1,86)
var eBM=_v()
_(r,eBM)
if(_oz(z,0,e,s,gg)){eBM.wxVkey=1
var bCM=_n('view')
var fGM=_n('view')
_rz(z,fGM,'class',1,e,s,gg)
var cHM=_mz(z,'image',['catchtap',2,'data-img',1,'mode',2,'src',3],[],e,s,gg)
_(fGM,cHM)
var hIM=_v()
_(fGM,hIM)
var oJM=_oz(z,7,e,s,gg)
var cKM=_gd(x[0],oJM,e_,d_)
if(cKM){
var oLM=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
hIM.wxXCkey=3
cKM(oLM,oLM,hIM,gg)
gg.f=cur_globalf
}
else _w(oJM,x[0],1,871)
_(bCM,fGM)
var oDM=_v()
_(bCM,oDM)
if(_oz(z,8,e,s,gg)){oDM.wxVkey=1
}
var xEM=_v()
_(bCM,xEM)
if(_oz(z,9,e,s,gg)){xEM.wxVkey=1
var lMM=_v()
_(xEM,lMM)
var aNM=function(ePM,tOM,bQM,gg){
var xSM=_n('view')
var oTM=_v()
_(xSM,oTM)
if(_oz(z,11,ePM,tOM,gg)){oTM.wxVkey=1
}
var fUM=_n('view')
_rz(z,fUM,'class',12,ePM,tOM,gg)
var cVM=_v()
_(fUM,cVM)
if(_oz(z,13,ePM,tOM,gg)){cVM.wxVkey=1
var oXM=_n('view')
_rz(z,oXM,'class',14,ePM,tOM,gg)
var cYM=_v()
_(oXM,cYM)
if(_oz(z,15,ePM,tOM,gg)){cYM.wxVkey=1
var oZM=_v()
_(cYM,oZM)
if(_oz(z,16,ePM,tOM,gg)){oZM.wxVkey=1
}
oZM.wxXCkey=1
}
else if(_oz(z,17,ePM,tOM,gg)){cYM.wxVkey=2
}
cYM.wxXCkey=1
_(cVM,oXM)
}
else{cVM.wxVkey=2
var l1M=_v()
_(cVM,l1M)
if(_oz(z,18,ePM,tOM,gg)){l1M.wxVkey=1
}
l1M.wxXCkey=1
}
var hWM=_v()
_(fUM,hWM)
if(_oz(z,19,ePM,tOM,gg)){hWM.wxVkey=1
var a2M=_n('image')
_rz(z,a2M,'src',20,ePM,tOM,gg)
_(hWM,a2M)
}
cVM.wxXCkey=1
hWM.wxXCkey=1
hWM.wxXCkey=3
_(xSM,fUM)
oTM.wxXCkey=1
_(bQM,xSM)
return bQM
}
lMM.wxXCkey=4
_2z(z,10,aNM,e,s,gg,lMM,'item','index','')
}
var oFM=_v()
_(bCM,oFM)
if(_oz(z,21,e,s,gg)){oFM.wxVkey=1
}
var t3M=_v()
_(bCM,t3M)
var e4M=_oz(z,23,e,s,gg)
var b5M=_gd(x[0],e4M,e_,d_)
if(b5M){
var o6M=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
t3M.wxXCkey=3
b5M(o6M,o6M,t3M,gg)
gg.f=cur_globalf
}
else _w(e4M,x[0],1,4042)
var x7M=_v()
_(bCM,x7M)
var o8M=_oz(z,25,e,s,gg)
var f9M=_gd(x[0],o8M,e_,d_)
if(f9M){
var c0M=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
x7M.wxXCkey=3
f9M(c0M,c0M,x7M,gg)
gg.f=cur_globalf
}
else _w(o8M,x[0],1,4090)
var hAN=_v()
_(bCM,hAN)
var oBN=_oz(z,27,e,s,gg)
var cCN=_gd(x[0],oBN,e_,d_)
if(cCN){
var oDN=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
hAN.wxXCkey=3
cCN(oDN,oDN,hAN,gg)
gg.f=cur_globalf
}
else _w(oBN,x[0],1,4439)
oDM.wxXCkey=1
xEM.wxXCkey=1
xEM.wxXCkey=3
oFM.wxXCkey=1
_(eBM,bCM)
}
_ic(x[5],e_,x[0],e,s,r,gg);
eBM.wxXCkey=1
eBM.wxXCkey=3
a0L.pop()
a0L.pop()
a0L.pop()
a0L.pop()
tAM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/order-detail.wxml'] = [$gwx15_XC_7, './movie/pages/goods/order-detail.wxml'];else __wxAppCode__['movie/pages/goods/order-detail.wxml'] = $gwx15_XC_7( './movie/pages/goods/order-detail.wxml' );
	;__wxRoute = "movie/pages/goods/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/goods/order-detail.js";define("movie/pages/goods/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e};require("../../scripts/movie.js"),require("../../scripts/user.js");var r=require("../../scripts/global.js"),o=require("../../scripts/page.js");o({data:{order:null,refundProgressMap:{0:"不许退款",1:"申请退款",2:"退款中",3:"退款完成"},FAST_MEAL_STATUS_MAP:{0:"invalid",1:"generate-coupon",2:"meal-preparation",3:"waiting",4:"finish",5:"expired"}},onLoad:function(e){this.options=e,!r.isInit&&r.init(),r.user(),this.setData(e)},onShow:function(){this.onPullDownRefresh()},onPullDownRefresh:function(){var t=this;this.fetchDetail().then(e.stopPullDownRefresh,e.stopPullDownRefresh).then((function(){t.data.isFastMeal&&t.stats("b_ib8jf9hp")}))},onUnload:function(){},fetchDetail:function(){var e=this;r.$user.token;var t=r.request().get("/hostproxy/goods/trade/order/"+this.options.disOrderId+".json").header({token:r.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).end().then((function(t){if(t.body&&t.body.success){var o=t.body.data;o.deal.imageUrl=r.img(o.deal.imageUrl,128,128),o.coupons.forEach((function(e){e.codeChunk=r.code(e.code)}));var n=o.order&&!!o.order.fastMeal&&null!=o.order.fastMeal.status;if(e.setData({order:o,isFastMeal:n,fastMeal:o.order.fastMeal||{},showCouponCode:n&&![1,2,3,4].includes(+o.order.fastMeal.status)}),n){var a=+o.order.fastMeal.nextTick;"number"==typeof a&&a>0&&setTimeout((function(){e.fetchDetail()}),1e3*a)}return o}})).catch((function(t){e.data.order?e.handleError(t):e.handleError(t,"page")}));return t.then((function(t){e.fetchCinema(t.cinemas[0].cinemaId)})),t},fetchPayInfo:function(){var e=this.options.disOrderId;return r.request().post("/hostproxy/goods/trade/order/"+e+"/wx/pay/request.json").header("x-host","http://maoyanapi.vip.sankuai.com").header("token",r.$user.token).query({uuid:r.$uuid}).send({userid:r.$user.userId,channelId:r.channelId,clientType:4,ci:r.$location.city?r.$location.city.id:1,openid:r.$user.openId,wxAppId:r.appId,disOrderId:e,lat:r.$location.latitude,lng:r.$location.longitude}).end()},fetchCinema:function(e){var t=this;r.request().get("/hostproxy/mmcs/cinema/v0/cinema.json").query({cinemaId:e,channelId:r.channelId}).header({token:r.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).end().then((function(e){if(200===e.statusCode&&e.body.success){var r=e.body.data;t.cinemaLocation={latitude:r.lat,longitude:r.lng,address:r.addr,name:r.nm}}}))},onTapPay:function(){this.submitPay()},submitPay:function(){var t=this;this.fetchPayInfo().then((function(o){if(o.body.error)throw new Error(o.body.error.message);var n=o.body.data,a=n.url,s=n.disOrderId,i=n.fallbackStatus,d=n.payType;if(a){if(a=JSON.parse(a),"h5cashier"===d){var u="https://npay.meituan.com/i/cashier/show/index?auth=v2&token="+r.$user.token+"&tradeno="+a.tradeNo+"&pay_token="+a.payToken+"&nb_uuid="+r.$uuid+"&pay_success_url="+encodeURIComponent("/movie/pages/goods/order-result?disOrderId="+s);return void r.goto(u)}return t.requestPay(a,s)}if(503===i)return e.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1})})).catch(this.handleError.bind(this))},requestPay:function(o,n){var a=this;return r.wx2promiseify(e.requestPayment,t({},o)).then((function(){a.paySuccess(n)})).catch((function(t){e.hideToast(),t.errMsg&&-1!==t.errMsg.indexOf("cancel")||a.handleError(t)}))},paySuccess:function(t){e.redirectTo({url:"./order-result?disOrderId="+t})},onTapMap:function(){this.cinemaLocation&&e.openLocation(this.cinemaLocation)},onPreviewImage:function(t){var o=r.getPropSafely("target.dataset.img",t,null);o&&e.previewImage({_mt:{sceneToken:"my-2c3b0d8db48e430b"},current:o,urls:[o]})},applyRefund:function(){var e=this.data,t=e.order,o=e.source,n=t.order.disOrderId,a=t.coupons[0].code,s={url:"/movie/pages/goods/refund/apply?orderId="+n};t.order.refundStatus>1&&(s={url:"/movie/pages/goods/refund/detail?orderId="+n+"&code="+a}),"orderlist"==o&&(s.url+="&source="+o),r.goto(s.url)},copyCode:function(t){var r=t.currentTarget.dataset.code;e.setClipboardData({_mt:{sceneToken:"my-0e85d8e0642010ce"},data:r,success:function(){e.getClipboardData({_mt:{sceneToken:"my-8c548539e3dba3b2"},success:function(e){e.data}})}})}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/goods/order-detail.js'});require("movie/pages/goods/order-detail.js");$gwx15_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
function gz$gwx15_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_8=true;
var x=['./movie/pages/goods/order-result.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_8_1()
var aFN=e_[x[0]].j
var tGN=_v()
_(r,tGN)
if(_oz(z,0,e,s,gg)){tGN.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
tGN.wxXCkey=1
aFN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/order-result.wxml'] = [$gwx15_XC_8, './movie/pages/goods/order-result.wxml'];else __wxAppCode__['movie/pages/goods/order-result.wxml'] = $gwx15_XC_8( './movie/pages/goods/order-result.wxml' );
	;__wxRoute = "movie/pages/goods/order-result";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/goods/order-result.js";define("movie/pages/goods/order-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&(e[r]=s[r])}return e};require("../../scripts/movie.js"),require("../../scripts/user.js");var s=require("../../scripts/global.js"),r=require("../../scripts/page.js"),n={0:{iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchResult"},1:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"},2:{iconType:"info",btnText:"重新购买",btnHandler:"back"},3:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"}};r({onLoad:function(e){this.options=e,this.fetchResult()},onPullDownRefresh:function(){this.fetchResult().then(e.stopPullDownRefresh,e.stopPullDownRefresh)},fetchResult:function(){var r=this;return s.request().config("barLoading",!0).get("/hostproxy/goods/trade/order/"+this.options.disOrderId+"/pay/result.json").header({token:s.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).end().then((function(s){if(s.body&&s.body.success){var o=s.body.data;return r.setData(t({},o,n[o.status])),3===o.status&&setTimeout((function(){e.redirectTo({url:"./order-detail?disOrderId="+r.options.disOrderId})}),800),o}}))},back:function(){e.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/goods/order-result.js'});require("movie/pages/goods/order-result.js");$gwx15_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_9 || [];
function gz$gwx15_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'content']])
Z([3,'cashierMoney.value'])
Z([3,'mt-info-cell mt-one-px-border-both'])
Z([[6],[[7],[3,'cashierMoney']],[3,'value']])
Z([[10],[[7],[3,'cashierMoney']]])
Z([3,'listItem'])
Z([[6],[[7],[3,'couponNum']],[3,'value']])
Z([[10],[[7],[3,'couponNum']]])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_9=true;
var x=['./movie/pages/goods/refund/apply.wxml','../../../tpls/_apply.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_9_1()
var bIN=e_[x[0]].i
var oJN=e_[x[0]].j
_ai(bIN,x[1],e_,x[0],1,1)
var xKN=_v()
_(r,xKN)
if(_oz(z,0,e,s,gg)){xKN.wxVkey=1
var oLN=_v()
_(xKN,oLN)
if(_oz(z,1,e,s,gg)){oLN.wxVkey=1
var fMN=_n('view')
_rz(z,fMN,'class',2,e,s,gg)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,3,e,s,gg)){cNN.wxVkey=1
var oPN=_v()
_(cNN,oPN)
var cQN=_oz(z,5,e,s,gg)
var oRN=_gd(x[0],cQN,e_,d_)
if(oRN){
var lSN=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oPN.wxXCkey=3
oRN(lSN,lSN,oPN,gg)
gg.f=cur_globalf
}
else _w(cQN,x[0],1,483)
}
var hON=_v()
_(fMN,hON)
if(_oz(z,6,e,s,gg)){hON.wxVkey=1
var aTN=_v()
_(hON,aTN)
var tUN=_oz(z,8,e,s,gg)
var eVN=_gd(x[0],tUN,e_,d_)
if(eVN){
var bWN=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
aTN.wxXCkey=3
eVN(bWN,bWN,aTN,gg)
gg.f=cur_globalf
}
else _w(tUN,x[0],1,591)
}
cNN.wxXCkey=1
hON.wxXCkey=1
_(oLN,fMN)
}
oLN.wxXCkey=1
}
_ic(x[2],e_,x[0],e,s,r,gg);
xKN.wxXCkey=1
bIN.pop()
oJN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/refund/apply.wxml'] = [$gwx15_XC_9, './movie/pages/goods/refund/apply.wxml'];else __wxAppCode__['movie/pages/goods/refund/apply.wxml'] = $gwx15_XC_9( './movie/pages/goods/refund/apply.wxml' );
	;__wxRoute = "movie/pages/goods/refund/apply";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/goods/refund/apply.js";define("movie/pages/goods/refund/apply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),r=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e};require("../../../scripts/movie.js"),require("../../../scripts/user.js");var t=require("../../../scripts/global.js"),o=require("../../../scripts/page.js");o({data:{},onLoad:function(e){var o=this;this.setData(e);var n=e.orderId;this.loading(),t.request().get("/hostproxy/goods/trade/refundFromOrderDetail.json").header({token:t.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).query({orderId:n,token:t.$user.token,refundMethod:1,iuuid:t.$uuid}).end().then((function(e){var t=e.body.data.refundApplyInfoMap,n=t[1];n=t[n.canRefundCouponQuantity];var a=r({},n,{content:n.skuList,mode:{info:"原路退回",remarks:n.desc},cashierMoney:{info:"现金",value:!!parseFloat(n.cashierMoney),text:n.cashierMoney+"元"},couponNum:{info:"优惠券",value:!!parseFloat(n.couponNum),text:""+n.couponNum}});o.setData(a)})).catch((function(e){return o.handleError(e,"page")})).then((function(){o.loading(!1)}))},submitApply:function(){var r=this,o=this.data,n=o.orderId,a=o.canRefundCouponQuantity;t.request().get("/hostproxy/goods/trade/refund.json").header({token:t.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).query({orderId:n,token:t.$user.token,refundQuantity:a}).end().then((function(t){if(t.body.success){var o=t.body.data.currentRefundCouponSet[0];e.redirectTo({url:"/movie/pages/goods/refund/detail?orderId="+n+"&code="+o})}else{var a=t.body.message;r.toast(a||"服务器异常，请稍后再试")}})).then((function(e){return r.handleError(e)}))}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/goods/refund/apply.js'});require("movie/pages/goods/refund/apply.js");$gwx15_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_10 || [];
function gz$gwx15_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_10=true;
var x=['./movie/pages/goods/refund/detail.wxml','../../../tpls/_detail.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_10_1()
var xYN=e_[x[0]].i
var oZN=e_[x[0]].j
_ai(xYN,x[1],e_,x[0],1,1)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
xYN.pop()
oZN.pop()
oZN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[1],x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/refund/detail.wxml'] = [$gwx15_XC_10, './movie/pages/goods/refund/detail.wxml'];else __wxAppCode__['movie/pages/goods/refund/detail.wxml'] = $gwx15_XC_10( './movie/pages/goods/refund/detail.wxml' );
	;__wxRoute = "movie/pages/goods/refund/detail";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/goods/refund/detail.js";define("movie/pages/goods/refund/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../../scripts/movie.js"),require("../../../scripts/user.js");var t=require("../../../scripts/global.js"),n=require("../../../scripts/page.js");n({data:{theme:t.$theme},onLoad:function(e){var n=this;!t.isInit&&t.init(),t.user(),this.setData(e),this.loading(),this.fetchRefundData().catch((function(e){return n.handleError(e,"page")})).then((function(){n.loading(!1)}))},fetchRefundCouponList:function(){var e=this.data.orderId;return t.request().get("/proxy/goods/trade/order/"+e+"/refundCouponList.json").header({token:t.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).end().then((function(e){return e.body.data}))},fetchRefundData:function(){var e=this,n=this.data,o=n.orderId,s=n.code;return(s?Promise.resolve(s):this.fetchRefundCouponList().then((function(t){var n=Object.keys(t)[0];return e.data.code=n,n}))).then((function(e){return t.request().get("/hostproxy/goods/trade/refundDetail.json").header({token:t.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).query({orderId:o,couponCode:e}).end()})).then((function(t){var n=t.body.data,o=n.refundInfo,s=n.myProgress,a=n.mtProgresses,r=n.refundComplete,i=o.totalMoney,u=o.cashierMoney,c=o.cashierDetails,h=o.couponMoney,d=[],p=s||[],l=a||[],f=[],g=[];if(u=+u,i=+i,(h=+h)&&f.push(h+"元代金券直接返回用户账户"),u&&c)if(c.length>1)f.push(u+"元分"+c.length+"笔返回"),c.map((function(e,t){f.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),g.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),d.push("第"+(t+1)+"笔："+e.time)}));else{var m=c[0],v=m.toAccounts,y=m.time;v&&v.length&&(1===v.length&&h?f.push("剩余金额退回"+v[0]):v.map((function(e){f.push(e)}))),y&&d.push(y)}l.length>1?l.map((function(e,t){return e.text=g[t],e.progresses[0].nodes.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""})),e.nodes=e.progresses[0].nodes,e})):1===l.length&&l[0].progresses&&(p=(p.slice(0,p.length-1)||[]).concat(l[0].progresses[0].nodes)),p.map((function(e){e.desc=e.desc&&e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):e.title,e.time=e.time||""}));var j={refundComplete:r,totalMoney:{info:"退款金额",isMoney:!0,value:!!parseFloat(i),text:i+"元",isFirst:!0},accounts:{info:"退回账户",value:f.length&&(!!u||!!h),isList:!0,textList:f},time:{info:"到账时间",value:d.length,isList:!0,textList:d},process:{mySteps:p,mtSteps:l}};e.setData(j)})).catch((function(t){e.handleError(t,"page")}))},onReady:function(){},onShow:function(){var e=this,t=0;this.data.interval=setInterval((function(){t>=10?clearInterval(e.data.interval):(t++,e.fetchRefundData())}),3e3)},onHide:function(){clearInterval(this.data.interval)},onUnload:function(){clearInterval(this.data.interval)},onPullDownRefresh:function(){var e=this;this.fetchRefundData().then((function(t){return e.handleError(t)}))},phoneCall:function(t){e.makePhoneCall({phoneNumber:t.target.dataset.num})}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/goods/refund/detail.js'});require("movie/pages/goods/refund/detail.js");$gwx15_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_11 || [];
function gz$gwx15_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'1378'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'mMovies',[[7],[3,'mMovies']]],[[8],'mCinemas',[[7],[3,'mCinemas']]]],[[8],'mPaging',[[7],[3,'mPaging']]]],[[8],'mRequesting',[[7],[3,'mRequesting']]]],[[8],'mDisabledCityPage',[[7],[3,'mDisabledCityPage']]]],[[8],'showBgModal',[[7],[3,'showBgModal']]]],[[8],'selectBarItems',[[7],[3,'selectBarItems']]]],[[8],'selectItems',[[7],[3,'selectItems']]]],[[8],'selectedItems',[[7],[3,'selectedItems']]]],[[8],'activeAreaFilter',[[7],[3,'activeAreaFilter']]]])
Z([3,'movie-cinema'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_11=true;
var x=['./movie/pages/home/index.wxml','./_movie-cinema.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_11_1()
var c2N=e_[x[0]].i
var h3N=e_[x[0]].j
_ai(c2N,x[1],e_,x[0],1,1)
var o4N=_n('bannerAd')
_rz(z,o4N,'positionId',0,e,s,gg)
_(r,o4N)
var c5N=_v()
_(r,c5N)
var o6N=_oz(z,2,e,s,gg)
var l7N=_gd(x[0],o6N,e_,d_)
if(l7N){
var a8N=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
c5N.wxXCkey=3
l7N(a8N,a8N,c5N,gg)
gg.f=cur_globalf
}
else _w(o6N,x[0],1,80)
var t9N=_n('mt-back')
_(r,t9N)
_ic(x[2],e_,x[0],e,s,r,gg);
c2N.pop()
h3N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/home/index.wxml'] = [$gwx15_XC_11, './movie/pages/home/index.wxml'];else __wxAppCode__['movie/pages/home/index.wxml'] = $gwx15_XC_11( './movie/pages/home/index.wxml' );
	;__wxRoute = "movie/pages/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/home/index.js";define("movie/pages/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../scripts/movie.js"),require("../../scripts/user.js");var i=require("../../scripts/global.js"),o=require("../../scripts/page.js"),n=require("./_movie-cinema.js"),r=require("../../tpls/_select-bar.js"),c=e(e({},r),{},{_scrollTop:0,hasShownRedirect:!1,data:e({},r.data),val_cid:"c_movie_c0cko51r",onLoad:function(e){var o=this;if(e.redirect&&!this.hasShownRedirect)return this.indexRedirect(e);this.init(),this.on("refreshCinemas",(function(){n.getSelectCinemas()})),this.on("toggleSelectBar",(function(e){if(e&&o._scrollTop<215&&t.pageScrollTo){var n=215*i.$systemInfo.screenWidth/750*2;setTimeout((function(){return t.pageScrollTo({scrollTop:n})}),100)}})),c.val_val={custom:{city_id:i.getPropSafely("$location.city.id",i,1)}}},onShow:function(){i.getPropSafely("$location.city.id",i,!1)?this.init({needCity:!1}):this.hasShownRedirect&&this.init()},onPullDownRefresh:function(){n.render().then(t.stopPullDownRefresh,t.stopPullDownRefresh)},onReachBottom:function(){n.onReachBottom()},onPageScroll:function(e){var t=e.scrollTop;this._scrollTop=t},init:function(e){var t=this,o=i.loading.bind(i,!1);i.loading(!0),i.init(e).then((function(){return t.getSelectItems().catch((function(){})),n.init(t).render()})).then(o).catch(o)},indexRedirect:function(e){var i=this,o=e.redirect,n=decodeURIComponent(o);return t.navigateTo({url:n,complete:function(){i.hasShownRedirect=!0}})}});o(c);
},{isPage:true,isComponent:true,currentFile:'movie/pages/home/index.js'});require("movie/pages/home/index.js");$gwx15_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_12 || [];
function gz$gwx15_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'order']],[3,'movieName']])
Z([3,'onSubmit'])
Z([[6],[[7],[3,'order']],[3,'cinemaId']])
Z([[6],[[7],[3,'order']],[3,'movieId']])
Z(z[0])
Z([3,'true'])
Z([[6],[[7],[3,'modal']],[3,'page']])
Z([[10],[[7],[3,'seatsInfo']]])
Z([3,'seats'])
Z([3,'mt-price-cells mt-panel mt-list-view'])
Z([[7],[3,'priceCells']])
Z([3,'name'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'lockPrice',[[7],[3,'lockPrice']]]])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'guideDiscountCard'])
Z([3,'discountCard'])
Z([3,'flex flex-between'])
Z([[6],[[7],[3,'ext']],[3,'name']])
Z([3,'discountCard-right flex flex-middle'])
Z([[6],[[7],[3,'ext']],[3,'grey']])
Z([[2,'!'],[[7],[3,'lockPrice']]])
Z([3,'maoyanActivityAndCoupon'])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onTapMaoyanActivityAndCoupon']])
Z([3,'mt-list-view-item'])
Z([3,'mt-clearfix'])
Z([[6],[[7],[3,'ext']],[3,'activityName']])
Z(z[20])
Z([3,'merchantCoupon'])
Z([[2,'>'],[[6],[[6],[[7],[3,'ext']],[3,'availableList']],[3,'length']],[1,0]])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onTapMerchantCoupon']])
Z(z[23])
Z(z[20])
Z([3,'migrate'])
Z([[7],[3,'discountCardUnionPay']])
Z([3,'discountCardBox'])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'gotoDiscountCardDetail']])
Z([3,'discountCardBoxTitle'])
Z([[6],[[7],[3,'discountCardUnionPay']],[3,'memberCardId']])
Z([[6],[[7],[3,'discountCardUnionPay']],[3,'link']])
Z(z[20])
Z([[6],[[7],[3,'discountCardUnionPay']],[3,'showArrowIcon']])
Z([[2,'||'],[[7],[3,'hasUnpaidCard']],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'lockPrice']]],[[7],[3,'discountCardUnionPay']]],[[6],[[7],[3,'discountCardUnionPay']],[3,'supportUnionPay']]]])
Z([a,[3,'discount-card-union-pay flex flex-row flex-middle '],[[2,'?:'],[[6],[[7],[3,'discountCardUnionPay']],[3,'hasPromotion']],[1,'haspromotion'],[1,'notpromotion']]])
Z([3,'card-recom'])
Z([3,'https://static.meituan.net/bs/myfe/wxapp/file/images/membercard/cardRecom.png'])
Z(z[35])
Z([3,'card-link'])
Z(z[37])
Z(z[38])
Z([[6],[[6],[[7],[3,'discountCardUnionPay']],[3,'descs']],[1,0]])
Z(z[20])
Z([[2,'?:'],[[7],[3,'lockPrice']],[1,''],[1,'onSwitchDiscountCardUnionPay']])
Z([3,'card-right'])
Z(z[37])
Z([3,'card-desc-right-wrap'])
Z([[2,'&&'],[[6],[[7],[3,'discountCardUnionPay']],[3,'hasPromotion']],[[2,'!'],[[7],[3,'lockPrice']]]])
Z([3,'promo-icon'])
Z([3,'https://static.meituan.net/bs/myfe/wxapp/file/images/membercard/promotion-icon.png'])
Z([[6],[[7],[3,'discountCardUnionPay']],[3,'hasPromotion']])
Z(z[20])
Z([3,'card-selected'])
Z([[2,'?:'],[[7],[3,'cardSelected']],[1,'https://static.meituan.net/bs/myfe/wxapp/file/images/membercard/chosen.png'],[1,'https://static.meituan.net/bs/myfe/wxapp/file/images/membercard/notchosen.png']])
Z([3,'card-selected-onlyshow'])
Z([3,'https://static.meituan.net/bs/myfe/wxapp/file/images/membercard/disablechosen.png'])
Z([[2,'&&'],[[7],[3,'discountCardUnionPay']],[[2,'!'],[[6],[[7],[3,'discountCardUnionPay']],[3,'supportUnionPay']]]])
Z([3,'gotoDiscountCardDetail'])
Z([a,z[42][1],z[42][2]])
Z(z[37])
Z(z[38])
Z(z[43])
Z(z[44])
Z(z[49])
Z([3,'card-desc-right-wrap notUnitPay'])
Z(z[58])
Z(z[56])
Z(z[57])
Z(z[58])
Z(z[40])
Z([3,'arrow-right'])
Z([3,'https://static.meituan.net/bs/myfe/wxapp/file/images/membercard/arrowicon.png'])
Z(z[33])
Z([[6],[[7],[3,'migrate']],[3,'display']])
Z([[6],[[7],[3,'migrate']],[3,'migrating']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'migrating']]],[[2,'!'],[[7],[3,'lockPrice']]]])
Z([[9],[[9],[[10],[[7],[3,'SnackList']]],[[8],'dealUnionPromotion',[[7],[3,'dealUnionPromotion']]]],[[8],'discountCardUnionPay',[[7],[3,'discountCardUnionPay']]]])
Z([3,'snack-list'])
Z([3,'onModalConfirm'])
Z([3,'知道了'])
Z([[7],[3,'modalHidden']])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'refund']],[3,'refundable']],[[6],[[7],[3,'migrate']],[3,'migratable']]],[1,'onTapRefundMigrateDetail'],[1,'']])
Z([3,'mt-tip'])
Z([[2,'||'],[[6],[[7],[3,'refund']],[3,'refundable']],[[6],[[7],[3,'migrate']],[3,'migratable']]])
Z([[6],[[7],[3,'modal']],[3,'priceDetailModal']])
Z([3,'hidePriceModal'])
Z([3,'mt-price-detail-layer'])
Z([[6],[[7],[3,'modal']],[1,'overlay-priceDetailModal']])
Z([3,'doNothing'])
Z([3,'mt-price-detail-modal'])
Z([[6],[[7],[3,'modal']],[1,'priceDetailModal']])
Z([[10],[[7],[3,'PriceDetail']]])
Z([3,'price-detail'])
Z([[6],[[7],[3,'modal']],[3,'refundMigrateDetailModal']])
Z([[6],[[7],[3,'modal']],[3,'merchantCoupon']])
Z([3,'onTapConfirmMerchantCoupon'])
Z([[6],[[7],[3,'modal']],[1,'overlay-merchantCoupon']])
Z(z[96])
Z([3,'mt-merchant-coupon mt-flex-column'])
Z(z[102])
Z([[9],[[8],'theme',[[7],[3,'theme']]],[[10],[[7],[3,'merchantCoupon']]]])
Z([3,'merchantCouponModal'])
Z(z[109])
Z([[6],[[7],[3,'availableList']],[1,0]])
Z([3,'mt-modal-content'])
Z(z[5])
Z([[6],[[7],[3,'modal']],[3,'snackDiscountModal']])
Z([3,'hideSnackDiscountModal'])
Z([[6],[[7],[3,'modal']],[1,'overlay-snackDiscountModal']])
Z(z[96])
Z([3,'mt-voucher'])
Z(z[114])
Z([[6],[[7],[3,'voucherList']],[3,'length']])
Z([3,'height:100%'])
Z([[7],[3,'voucherList']])
Z([3,'code'])
Z([3,'onTapVoucherItem'])
Z([3,'mt-coupon-item mt-flex'])
Z([[6],[[7],[3,'item']],[3,'code']])
Z([[6],[[7],[3,'item']],[3,'selected']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'tag']],[1,1]])
Z([[6],[[7],[3,'modal']],[3,'maoyanActivityAndCoupon']])
Z([3,'onTapConfirmMaoyanActivityAndCoupon'])
Z([[6],[[7],[3,'modal']],[1,'overlay-maoyanActivityAndCoupon']])
Z(z[96])
Z([3,'mt-activity-and-coupon mt-flex-column'])
Z(z[129])
Z([[9],[[9],[[8],'magiccardValue',[[7],[3,'magiccardValue']]],[[8],'theme',[[7],[3,'theme']]]],[[10],[[7],[3,'maoyanActivityAndCoupon']]]])
Z([3,'maoyanActivityAndCouponModal'])
Z(z[136])
Z(z[112])
Z(z[5])
Z([[6],[[7],[3,'maoyanActivity']],[3,'exist']])
Z([3,'onTapMaoyanActivityItem'])
Z([3,'mt-activity-item mt-flex'])
Z([[6],[[7],[3,'maoyanActivity']],[3,'list']])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'info']])
Z([[2,'=='],[[6],[[7],[3,'availableList']],[1,0]],[1,null]])
Z(z[111])
Z([3,'closeDynamicModal'])
Z([3,'b_movie_rckq1p5s_mc'])
Z([3,'b_movie_rckq1p5s_mv'])
Z([[7],[3,'myNotify']])
Z([[10],[[7],[3,'AccessLimit']]])
Z([3,'access-limit-modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_12=true;
var x=['./movie/pages/order/buy.wxml','./_snack-list.wxml','./_seats-info.wxml','../../tpls/access-limit.wxml','./_price-detail.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
d_[x[0]]["guideDiscountCard"]=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var b=x[0]+':guideDiscountCard'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/buy.wxml"],"",1)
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
d_[x[0]]["discountCard"]=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var b=x[0]+':discountCard'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',16,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,17,e,s,gg)){xC.wxVkey=1
}
var oD=_n('view')
_rz(z,oD,'class',18,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,19,e,s,gg)){fE.wxVkey=1
}
else{fE.wxVkey=2
var cF=_v()
_(fE,cF)
if(_oz(z,20,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
fE.wxXCkey=1
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["maoyanActivityAndCoupon"]=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var b=x[0]+':maoyanActivityAndCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',24,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,25,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,26,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["merchantCoupon"]=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var b=x[0]+':merchantCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,28,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,31,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["migrate"]=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var b=x[0]+':migrate'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/buy.wxml"],"",1)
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
d_[x[0]]["merchantCouponModal"]=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var b=x[0]+':merchantCouponModal'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,111,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['class',112,'scrollY',1],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["maoyanActivityAndCouponModal"]=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var b=x[0]+':maoyanActivityAndCouponModal'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/buy.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['class',138,'scrollY',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,140,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'view',['bindtap',141,'class',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,145,cI,oH,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,143,hG,e,s,gg,cF,'item','index','name')
_(xC,fE)
}
else if(_oz(z,146,e,s,gg)){xC.wxVkey=2
}
var oD=_v()
_(oB,oD)
if(_oz(z,147,e,s,gg)){oD.wxVkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var bAO=e_[x[0]].i
var oBO=e_[x[0]].j
_ai(bAO,x[1],e_,x[0],1,1)
_ai(bAO,x[2],e_,x[0],1,36)
_ai(bAO,x[3],e_,x[0],1,71)
_ai(bAO,x[4],e_,x[0],1,116)
var xCO=_v()
_(r,xCO)
if(_oz(z,0,e,s,gg)){xCO.wxVkey=1
var cIO=_mz(z,'form',['reportSubmit',-1,'bindsubmit',1,'data-cinemaid',1,'data-movieid',2,'data-moviename',3],[],e,s,gg)
var oJO=_mz(z,'scroll-view',['scrollY',5,'style',1],[],e,s,gg)
var bOO=_v()
_(oJO,bOO)
var oPO=_oz(z,8,e,s,gg)
var xQO=_gd(x[0],oPO,e_,d_)
if(xQO){
var oRO=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
bOO.wxXCkey=3
xQO(oRO,oRO,bOO,gg)
gg.f=cur_globalf
}
else _w(oPO,x[0],1,819)
var fSO=_n('view')
_rz(z,fSO,'class',9,e,s,gg)
var cTO=_v()
_(fSO,cTO)
var hUO=function(cWO,oVO,oXO,gg){
var aZO=_v()
_(oXO,aZO)
var t1O=_oz(z,13,cWO,oVO,gg)
var e2O=_gd(x[0],t1O,e_,d_)
if(e2O){
var b3O=_1z(z,12,cWO,oVO,gg) || {}
var cur_globalf=gg.f
aZO.wxXCkey=3
e2O(b3O,b3O,aZO,gg)
gg.f=cur_globalf
}
else _w(t1O,x[0],1,1337)
return oXO
}
cTO.wxXCkey=2
_2z(z,10,hUO,e,s,gg,cTO,'item','index','name')
_(oJO,fSO)
var lKO=_v()
_(oJO,lKO)
if(_oz(z,33,e,s,gg)){lKO.wxVkey=1
var o4O=_n('view')
_rz(z,o4O,'class',34,e,s,gg)
var o6O=_mz(z,'view',['catchtap',35,'class',1,'data-cardid',2,'data-url',3],[],e,s,gg)
var f7O=_v()
_(o6O,f7O)
if(_oz(z,39,e,s,gg)){f7O.wxVkey=1
var c8O=_v()
_(f7O,c8O)
if(_oz(z,40,e,s,gg)){c8O.wxVkey=1
}
c8O.wxXCkey=1
}
f7O.wxXCkey=1
_(o4O,o6O)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,41,e,s,gg)){x5O.wxVkey=1
var h9O=_n('view')
_rz(z,h9O,'class',42,e,s,gg)
var o0O=_mz(z,'image',['class',43,'src',1],[],e,s,gg)
_(h9O,o0O)
var cAP=_mz(z,'view',['catchtap',45,'class',1,'data-cardid',2,'data-url',3],[],e,s,gg)
var oBP=_v()
_(cAP,oBP)
if(_oz(z,49,e,s,gg)){oBP.wxVkey=1
var lCP=_v()
_(oBP,lCP)
if(_oz(z,50,e,s,gg)){lCP.wxVkey=1
}
lCP.wxXCkey=1
}
oBP.wxXCkey=1
_(h9O,cAP)
var aDP=_mz(z,'view',['catchtap',51,'class',1,'data-cardId',2],[],e,s,gg)
var eFP=_n('view')
_rz(z,eFP,'class',54,e,s,gg)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,55,e,s,gg)){bGP.wxVkey=1
var xIP=_mz(z,'image',['class',56,'src',1],[],e,s,gg)
_(bGP,xIP)
}
var oHP=_v()
_(eFP,oHP)
if(_oz(z,58,e,s,gg)){oHP.wxVkey=1
}
bGP.wxXCkey=1
bGP.wxXCkey=3
oHP.wxXCkey=1
_(aDP,eFP)
var tEP=_v()
_(aDP,tEP)
if(_oz(z,59,e,s,gg)){tEP.wxVkey=1
var oJP=_mz(z,'image',['class',60,'src',1],[],e,s,gg)
_(tEP,oJP)
}
else{tEP.wxVkey=2
var fKP=_mz(z,'image',['class',62,'src',1],[],e,s,gg)
_(tEP,fKP)
}
tEP.wxXCkey=1
tEP.wxXCkey=3
tEP.wxXCkey=3
_(h9O,aDP)
_(x5O,h9O)
}
else if(_oz(z,64,e,s,gg)){x5O.wxVkey=2
var cLP=_mz(z,'navigator',['catchtap',65,'class',1,'data-cardid',2,'data-url',3],[],e,s,gg)
var cOP=_mz(z,'image',['class',69,'src',1],[],e,s,gg)
_(cLP,cOP)
var hMP=_v()
_(cLP,hMP)
if(_oz(z,71,e,s,gg)){hMP.wxVkey=1
}
var oPP=_n('view')
_rz(z,oPP,'class',72,e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,73,e,s,gg)){lQP.wxVkey=1
var tSP=_mz(z,'image',['class',74,'src',1],[],e,s,gg)
_(lQP,tSP)
}
var aRP=_v()
_(oPP,aRP)
if(_oz(z,76,e,s,gg)){aRP.wxVkey=1
}
lQP.wxXCkey=1
lQP.wxXCkey=3
aRP.wxXCkey=1
_(cLP,oPP)
var oNP=_v()
_(cLP,oNP)
if(_oz(z,77,e,s,gg)){oNP.wxVkey=1
var eTP=_mz(z,'image',['class',78,'src',1],[],e,s,gg)
_(oNP,eTP)
}
hMP.wxXCkey=1
oNP.wxXCkey=1
oNP.wxXCkey=3
_(x5O,cLP)
}
x5O.wxXCkey=1
x5O.wxXCkey=3
x5O.wxXCkey=3
_(lKO,o4O)
}
var aLO=_v()
_(oJO,aLO)
if(_oz(z,80,e,s,gg)){aLO.wxVkey=1
}
var tMO=_v()
_(oJO,tMO)
if(_oz(z,81,e,s,gg)){tMO.wxVkey=1
var bUP=_v()
_(tMO,bUP)
if(_oz(z,82,e,s,gg)){bUP.wxVkey=1
}
bUP.wxXCkey=1
}
var eNO=_v()
_(oJO,eNO)
if(_oz(z,83,e,s,gg)){eNO.wxVkey=1
var oVP=_v()
_(eNO,oVP)
var xWP=_oz(z,85,e,s,gg)
var oXP=_gd(x[0],xWP,e_,d_)
if(oXP){
var fYP=_1z(z,84,e,s,gg) || {}
var cur_globalf=gg.f
oVP.wxXCkey=3
oXP(fYP,fYP,oVP,gg)
gg.f=cur_globalf
}
else _w(xWP,x[0],1,8017)
}
var cZP=_mz(z,'modal',['noCancel',-1,'bindconfirm',86,'confirmText',1,'hidden',2],[],e,s,gg)
_(oJO,cZP)
lKO.wxXCkey=1
lKO.wxXCkey=3
aLO.wxXCkey=1
tMO.wxXCkey=1
eNO.wxXCkey=1
_(cIO,oJO)
var h1P=_mz(z,'view',['bindtap',89,'class',1],[],e,s,gg)
var o2P=_v()
_(h1P,o2P)
if(_oz(z,91,e,s,gg)){o2P.wxVkey=1
}
o2P.wxXCkey=1
_(cIO,h1P)
_(xCO,cIO)
}
var oDO=_v()
_(r,oDO)
if(_oz(z,92,e,s,gg)){oDO.wxVkey=1
var c3P=_mz(z,'view',['bindtap',93,'class',1,'style',2],[],e,s,gg)
var o4P=_mz(z,'view',['catchtap',96,'class',1,'style',2],[],e,s,gg)
var l5P=_v()
_(o4P,l5P)
var a6P=_oz(z,100,e,s,gg)
var t7P=_gd(x[0],a6P,e_,d_)
if(t7P){
var e8P=_1z(z,99,e,s,gg) || {}
var cur_globalf=gg.f
l5P.wxXCkey=3
t7P(e8P,e8P,l5P,gg)
gg.f=cur_globalf
}
else _w(a6P,x[0],1,10383)
_(c3P,o4P)
_(oDO,c3P)
}
var fEO=_v()
_(r,fEO)
if(_oz(z,101,e,s,gg)){fEO.wxVkey=1
}
var cFO=_v()
_(r,cFO)
if(_oz(z,102,e,s,gg)){cFO.wxVkey=1
var b9P=_mz(z,'view',['bindtap',103,'style',1],[],e,s,gg)
var o0P=_mz(z,'view',['catchtap',105,'class',1,'style',2],[],e,s,gg)
var xAQ=_v()
_(o0P,xAQ)
var oBQ=_oz(z,109,e,s,gg)
var fCQ=_gd(x[0],oBQ,e_,d_)
if(fCQ){
var cDQ=_1z(z,108,e,s,gg) || {}
var cur_globalf=gg.f
xAQ.wxXCkey=3
fCQ(cDQ,cDQ,xAQ,gg)
gg.f=cur_globalf
}
else _w(oBQ,x[0],1,11774)
_(b9P,o0P)
_(cFO,b9P)
}
var hGO=_v()
_(r,hGO)
if(_oz(z,114,e,s,gg)){hGO.wxVkey=1
var hEQ=_mz(z,'view',['bindtap',115,'style',1],[],e,s,gg)
var oFQ=_mz(z,'view',['catchtap',117,'class',1,'style',2],[],e,s,gg)
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,120,e,s,gg)){cGQ.wxVkey=1
var oHQ=_mz(z,'scroll-view',['scrollY',-1,'style',121],[],e,s,gg)
var lIQ=_v()
_(oHQ,lIQ)
var aJQ=function(eLQ,tKQ,bMQ,gg){
var xOQ=_mz(z,'view',['bindtap',124,'class',1,'data-code',2,'data-selected',3],[],eLQ,tKQ,gg)
var oPQ=_v()
_(xOQ,oPQ)
if(_oz(z,128,eLQ,tKQ,gg)){oPQ.wxVkey=1
}
oPQ.wxXCkey=1
_(bMQ,xOQ)
return bMQ
}
lIQ.wxXCkey=2
_2z(z,122,aJQ,e,s,gg,lIQ,'item','index','code')
_(cGQ,oHQ)
}
else{cGQ.wxVkey=2
}
cGQ.wxXCkey=1
cGQ.wxXCkey=3
_(hEQ,oFQ)
_(hGO,hEQ)
}
var oHO=_v()
_(r,oHO)
if(_oz(z,129,e,s,gg)){oHO.wxVkey=1
var fQQ=_mz(z,'view',['bindtap',130,'style',1],[],e,s,gg)
var cRQ=_mz(z,'view',['catchtap',132,'class',1,'style',2],[],e,s,gg)
var hSQ=_v()
_(cRQ,hSQ)
var oTQ=_oz(z,136,e,s,gg)
var cUQ=_gd(x[0],oTQ,e_,d_)
if(cUQ){
var oVQ=_1z(z,135,e,s,gg) || {}
var cur_globalf=gg.f
hSQ.wxXCkey=3
cUQ(oVQ,oVQ,hSQ,gg)
gg.f=cur_globalf
}
else _w(oTQ,x[0],1,15760)
_(fQQ,cRQ)
_(oHO,fQQ)
}
var lWQ=_mz(z,'dynamicModal',['bindclose',148,'clickBid',1,'mvBid',2,'notify',3],[],e,s,gg)
_(r,lWQ)
var aXQ=_v()
_(r,aXQ)
var tYQ=_oz(z,153,e,s,gg)
var eZQ=_gd(x[0],tYQ,e_,d_)
if(eZQ){
var b1Q=_1z(z,152,e,s,gg) || {}
var cur_globalf=gg.f
aXQ.wxXCkey=3
eZQ(b1Q,b1Q,aXQ,gg)
gg.f=cur_globalf
}
else _w(tYQ,x[0],1,18873)
_ic(x[5],e_,x[0],e,s,r,gg);
xCO.wxXCkey=1
xCO.wxXCkey=3
oDO.wxXCkey=1
fEO.wxXCkey=1
cFO.wxXCkey=1
cFO.wxXCkey=3
hGO.wxXCkey=1
hGO.wxXCkey=3
oHO.wxXCkey=1
oHO.wxXCkey=3
bAO.pop()
bAO.pop()
bAO.pop()
bAO.pop()
oBO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[x[5]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/buy.wxml'] = [$gwx15_XC_12, './movie/pages/order/buy.wxml'];else __wxAppCode__['movie/pages/order/buy.wxml'] = $gwx15_XC_12( './movie/pages/order/buy.wxml' );
	;__wxRoute = "movie/pages/order/buy";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/order/buy.js";define("movie/pages/order/buy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0}),t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},a=require("../../scripts/global.js"),n=require("../../scripts/page.js"),i=require("../../scripts/date2.js"),o=require("../../scripts/modal.js"),r=require("../../scripts/risk.js"),s=require("./_snack-list.js"),c=require("./_seats-info.js"),d=require("./_price-detail.js"),u=require("../../tpls/access-limit.js"),l=(require("../../scripts/utils.js").parseQuery,void 0),h="",p="",m=[302,503,504,505,506,602,609,610,622,628,638,639,640,641,642,100001,105681,105682];function f(t,a,n){e.showModal({content:t,showCancel:!!n,confirmText:"知道了",success:function(e){e.confirm?a&&a():e.cancel&&n&&n()}})}function y(e,t,a){var n=void 0;void 0===e.emit&&(n={},e.emit=function(t){for(var a=arguments.length,i=Array(a>1?a-1:0),o=1;o<a;o++)i[o-1]=arguments[o];var r=n[t];"function"==typeof r&&r.apply(e,i)},e.emit.__mapListener=n),(n=e.emit.__mapListener)[t]=a}n({data:{modalHidden:!0,order:{},inputFocus:!1,inputError:!1,panelExpand:!1,magiccardValue:"",theme:a.$theme,timeover:!1,myNotify:null,applyCard:0,cardSelected:!1,hasUnpaidCard:!1,lockPrice:!1},discoundViewHasStats:!1,val_cid:"c_movie_9vdkjljp",onLoad:function(t){e.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var n=this;this.options=t,this.accessLimit=new u({page:this}),this.accessLimit.onConfirm=function(){n.emit("refreshorderdata")},this.snackList=new s({page:this,orderId:t.orderId,cinemaId:t.cinemaId,token:a.$user.token,channelId:a.channelId}),this.snackList.on("priceChange",(function(e){n.refreshPrice({data:{cellName:"dealSelected",dealList:e}})})),this.priceDetail=new d,this.SeatsInfo=new c({page:this}),o(this,{maoyanActivityAndCoupon:{},merchantCoupon:{},priceDetailModal:{height:"60%"},snackDiscountModal:{},refundMigrateDetailModal:{noBottom:!0,height:"60%"}}),y(this.maoyanActivityAndCoupon,"refreshCheckedText",(function(e){var t,a,n;e.checkedText=(t="已选择",a=[{value:e.maoyanActivity.withActivity,text:"1个活动"},{value:e.availableList?e.availableList.filter((function(e){return e.checked})).length:"",separator:"，",text:"$value张优惠券"}],(n=a.reduce((function(e,t){var a=t.value,n=t.separator,i=void 0===n?"":n,o=t.text;return a?e+(e?i:"")+o.replace(/\$value/g,a):e}),""))?t+n:"")})),y(this.maoyanActivityAndCoupon,"setdata",(function(e){var t=n.data.priceCells.filter((function(e){return"maoyanActivityAndCoupon"===e.name})).map((function(e){return e.ext}));if(t=t[0]||{},e=e||t.chosenCoupon,t.availableList&&t.availableList.length)for(var a=function(){var a=t.availableList[i];a.checked=!!e.filter((function(e){return e.code===a.code&&e.source===a.source}))[0]},i=0;i<t.availableList.length;i++)a();n.maoyanActivityAndCoupon.emit("refreshCheckedText",t),n.setData({maoyanActivityAndCoupon:t})})),y(this.merchantCoupon,"refreshCheckedText",(function(e){})),y(this.merchantCoupon,"setdata",(function(){var e=n.data.priceCells.filter((function(e){return"merchantCoupon"===e.name})).map((function(e){return e.ext}));if((e=e[0]||{}).availableList&&e.availableList[0])for(var t=function(){var t=e.availableList[a];t.checked=!!e.chosenMerchantCoupon.filter((function(e){return e.code===t.code&&e.source===t.source}))[0]},a=0;a<e.availableList.length;a++)t();n.merchantCoupon.emit("refreshCheckedText",e),n.setData({merchantCoupon:e})})),r.params(),y(this,"refreshorderdata",(function(){n.fetchOrder().then((function(i){i.notify&&(n.notifyCache=i.notify,n.notifyCache.jumpUrl="".concat(n.notifyCache.jumpUrl,"&from=mtwxapp&page=page_order&token=").concat(a.$user.token)),i.order.msg&&e.showModal({title:"确认订单",content:i.order.msg,showCancel:!1});var o=n.data.applyCard;if(i.discountCardUnionPayList&&i.discountCardUnionPayList.unpaidOrderVO)i.hasUnpaidCard=!0,i.discountCardUnionPay=n.formatDiscountCardUnionPay(i.discountCardUnionPayList.unpaidOrderVO),i.discountCardUnionPay.moduleTitle=i.discountCardUnionPayList.moduleTitle,i.discountCardUnionPay.optionalText=i.discountCardUnionPayList.optionalText,i.discountCardUnionPay.showArrowIcon=i.discountCardUnionPayList.showArrowIcon,p=i.discountCardUnionPay.orderId;else if(i.discountCardUnionPayList&&i.discountCardUnionPayList.allUnionPayVOs&&i.discountCardUnionPayList.allUnionPayVOs.length){for(var r=0;r<i.discountCardUnionPayList.allUnionPayVOs.length;r++)if(i.discountCardUnionPayList.allUnionPayVOs[r].defaultShow){i.discountCardUnionPay=n.formatDiscountCardUnionPay(i.discountCardUnionPayList.allUnionPayVOs[r]),i.discountCardUnionPay.moduleTitle=i.discountCardUnionPayList.moduleTitle,i.discountCardUnionPay.optionalText=i.discountCardUnionPayList.optionalText,i.discountCardUnionPay.showArrowIcon=i.discountCardUnionPayList.showArrowIcon;break}}else i.discountCardUnionPay="";if(!n.discoundViewHasStats&&i.discountCardUnionPay&&(n.stats("view","view_b_eefLC",{cinemaid:t.cinemaId||i.order.cinemaId}),n.discoundViewHasStats=!0),!i.discountCardUnionPay||Number(i.discountCardUnionPay.select)===o||i.hasUnpaidCard){n.emit("setorderdata",i);var s=t.cinemaId||i.order.cinemaId;s&&(n.options.cinemaId=s,n.snackList.opts.cinemaId=s,n.snackList.render())}else n.onSwitchDiscountCardUnionPay({currentTarget:{dataset:{cardid:i.discountCardUnionPay.memberCardId}}},!0)})).catch((function(a){var i=a&&a.res&&a.res.data.error,o=i.code;if(109909===o||109911===o?e.showModal({content:i.message,showCancel:!1,confirmText:"知道了",complete:function(){n.cancelOrder(t.orderId).then((function(){n.jumpToOrderlist()}))}}):109910===o&&e.showModal({content:i.message,showCancel:!1,confirmText:"知道了",complete:function(){n.jumpToOrderlist()}}),Object.keys(n.data.order).length)n.handleError(a);else{var r=u.getAttachFromError(a);if(r)return n.accessLimit.render(r),void n.accessLimit.show();n.handleError(a,!0)}})),n.stats("b_yh99d46g")})),y(this,"setorderdata",(function(e){if(e.orderShowTime=i(e.order.showTime).toString("EMM-dd HH:mm"),this.SeatsInfo.render(e.order),e.order.totalCount=e.order.sectionSeats.reduce((function(e,t){return{count:e.count+t.count}}),{count:0}).count,e.migrateTip=e.migrate.tip?e.migrate.tip.split("\n"):"",e.refundMigrateTip=e.others&&e.others.refundMigrateUnionNote&&e.others.refundMigrateUnionNote.split?e.others.refundMigrateUnionNote.split("\n"):"",e.refund.noticeArr=e.refund.note?e.refund.note.split("\n"):[],e.migrate.noticeArr=e.migrate.note?e.migrate.note.split("\n"):[],e.discountCardUnionPayList&&e.discountCardUnionPayList.unpaidOrderVO)e.hasUnpaidCard=!0,e.discountCardUnionPay=n.formatDiscountCardUnionPay(e.discountCardUnionPayList.unpaidOrderVO),e.discountCardUnionPay.moduleTitle=e.discountCardUnionPayList.moduleTitle,e.discountCardUnionPay.optionalText=e.discountCardUnionPayList.optionalText,e.discountCardUnionPay.showArrowIcon=e.discountCardUnionPayList.showArrowIcon,p=e.discountCardUnionPay.orderId;else if(e.discountCardUnionPayList&&e.discountCardUnionPayList.allUnionPayVOs&&e.discountCardUnionPayList.allUnionPayVOs.length){for(var t=0;t<e.discountCardUnionPayList.allUnionPayVOs.length;t++)if(e.discountCardUnionPayList.allUnionPayVOs[t].defaultShow){e.discountCardUnionPay=n.formatDiscountCardUnionPay(e.discountCardUnionPayList.allUnionPayVOs[t]),e.discountCardUnionPay.moduleTitle=e.discountCardUnionPayList.moduleTitle,e.discountCardUnionPay.optionalText=e.discountCardUnionPayList.optionalText,e.discountCardUnionPay.showArrowIcon=e.discountCardUnionPayList.showArrowIcon;break}}else e.discountCardUnionPay="";var o=e.migrate,r="";o&&0!==o.mode?(r=1===o.mode?"还需支付":"实际退款",e.payMoney=o.deduct):(r="",e.payMoney=n.getTotalPrice(e)),e.payTip=r,e.payEndDate=+new Date+1e3*e.order.payLeftSecond,e.order.mobilePhone||(e.order.mobilePhone=a.$user.mobile),e.order.lockPrice&&n.setData({lockPrice:e.order.lockPrice}),n.setData(e),n.emit("tickpayleft")})),y(this,"tickpayleft",(function(){clearTimeout(l);var e=n.data,t=e.modalHidden,a=e.timeover,o=e.payEndDate;if(o){var r=o-new Date;r<=0&&(r=0,t=!1,a=!0),n.setData({timeleft:i(r).toString("mm:ss"),modalHidden:t,timeover:a})}a||(l=setTimeout((function(){return n.emit("tickpayleft")}),1e3))})),a.user().then((function(){a.getFingerprint((function(e){n.fingerprint=e,n.emit("refreshorderdata")}))})).catch((function(t){e.navigateBack()}))},fetchOrder:function(){var e=this.options;if(a._orderInfo){var t=a._orderInfo;return delete a._orderInfo,Promise.resolve(t)}return a.request().post("/createorder/v14/unpaid.json").header({"content-type":"application/x-www-form-urlencoded",token:a.$user&&a.$user.token?a.$user.token:""}).send({channelId:a.channelId,clientType:"wechat_small_program",orderSource:"movie",orderId:e.orderId,version_name:getApp().version}).host("api").ta().end().then((function(e){return e.body.data}))},onShow:function(){this.isPaid||this.isRelease||(this.hasHided&&this.discountCardHasJump&&this.refreshOrderOnAppShow(),this.emit&&this.emit("tickpayleft")),this.hasHided=!1,this.discountCardHasJump=!1,this.isRelease=!1},onHide:function(){this.hasHided=!0,clearTimeout(l)},onUnload:function(){clearTimeout(l)},refreshOrderOnAppShow:function(){this.emit&&this.emit("refreshorderdata",{onAppShow:!0})},gotoDiscountCardDetail:function(e){var t=e.currentTarget.dataset,n=t.url,i=t.cardid;this.stats("click_b_LhScE",{cinemaid:this.options.cinemaId,cardid:i}),n&&(this.discountCardHasJump=!0,a.goto(n))},formatDiscountCardUnionPay:function(e){return e.descs=e.simpleDesc.split(/[{|}]/),e},onSwitchDiscountCard:function(e){this.refreshPrice({data:{cellName:"discountCard",withDiscountCard:e.detail.value}})},onSwitchDiscountCardUnionPay:function(e,t){var a=e.currentTarget.dataset.cardid,n=this.data,i=n.applyCard,o=n.cardSelected;this.setData({memberCardId:a}),t||(this.stats("click_b_7ORYz",{is_open:!i,cinemaid:this.options.cinemaId,cardid:a}),this.setData({applyCard:Number(!i),cardSelected:!o})),this.refreshPrice({data:{cellName:"cardSelected",applyCard:Number(t?i:!i)}})},onTapMaoyanActivityAndCoupon:function(){this.maoyanActivityAndCoupon.emit("setdata"),this.maoyanActivityAndCoupon.show(),this.stats("b_movie_jzroy3p5_mc")},onTapMaoyanActivityItem:function(){var e=this.data.maoyanActivityAndCoupon;this.refreshPrice({data:{withActivity:!e.maoyanActivity.withActivity,cellName:"maoyanActivityAndCoupon"}})},onTapMaoyanCouponItem:function(e){var t=void 0,a=void 0,n=this.data.maoyanActivityAndCoupon,i=e.currentTarget.dataset.index,o=n.availableList[i];o.showUseful?(a=!o.checked)&&(t=this.checkCoupons(o,n)):t=o.unUsefulReason,t?this.toast(t):(n.availableList[i].checked=a,this.maoyanActivityAndCoupon.emit("refreshCheckedText",n),this.refreshPrice({data:{cellName:"maoyanActivityAndCoupon"}}))},checkCoupons:function(e,t){var a=this.data,n=a.order.seats.count,i=a.maoyanActivityAndCoupon,o=a.merchantCoupon;null==i&&(this.maoyanActivityAndCoupon.emit("setdata"),i=this.data.maoyanActivityAndCoupon),null==o&&(this.merchantCoupon.emit("setdata"),o=this.data.merchantCoupon);var r=function(e){return e.checked},s=i.availableList.filter(r),c=o&&o.availableList?o.availableList.filter(r):[],d=s.length+c.length,u=s.concat(c).filter((function(e){return 1===e.type})).length,l=s.concat(c).filter((function(e){return 2===e.type})).length;if(d>n)return"每笔订单最多使用"+(n+1)+"张券";if(1===e.type){if(l>=n)return"您已选择了"+n+"张通兑券, 不能继续使用"}else if(2===e.type)if(0===u){if(l>=n)return"最多使用"+n+"张通兑券"}else if(l>=n-1)return"请先取消勾选的代金券, 才能继续使用"},onTapConfirmMaoyanActivityAndCoupon:function(e){this.maoyanActivityAndCoupon.hide()},onInputMagicCard:function(e){var t=e.detail.value;this.setData({magiccard:t})},onTapBindMagicCard:function(){var t=this,n=this.data,i=n.id,o=n.magiccard;this.setData({magiccardValue:o}),o?a.request().post("/createorder/v14/bindcoupon.json").header({"content-type":"application/x-www-form-urlencoded",token:a.$user.token}).send({orderId:i,code:o,orderSource:"movie",channelId:a.channelId,clientType:"wechat_small_program",uuid:a.$uuid,version_name:getApp().version,fingerprint:this.fingerprint}).host("api").ta().end().then((function(e){var a=e.body.data;if(a.bind&&!a.bind.success)throw new Error(a.bind.failReason);if(a.price){var n=t.data.maoyanActivityAndCoupon,i=a.price.priceCells.filter((function(e){return"maoyanActivityAndCoupon"===e.name})).map((function(e){return e.ext.availableList}))[0];t.sortCouponList(n.availableList,i),t.emit("setorderdata",a.price),t.maoyanActivityAndCoupon.emit("setdata",n.availableList.reduce((function(e,t){var a=t.checked,n=t.code,i=t.source;return a&&e.push({code:n,source:i}),e}),[])),t.setData({magiccardValue:"",magiccard:""})}else t.reportError({message:"绑券接口未返回price",data:a})})).catch((function(a){t.setData({magiccardValue:"",magiccard:""});var n=a&&a.res&&a.res.data.error;109901!==n.code?t.handleError(a.message):e.showModal({content:n.message,showCancel:!1,confirmText:"知道了",complete:function(){t.jumpToOrderlist()}})})):this.toast("优惠券不能为空")},sortCouponList:function(e,t){if((t=t||[]).length>e.length){for(var a=-1,n=t.length;n--;){if(0===e.filter((function(e){return e.code===t[n].code})).length){a=n;break}}a>-1&&t.unshift(t.splice(a,1)[0])}return t},onTapMerchantCoupon:function(){this.merchantCoupon.emit("setdata"),this.merchantCoupon.show()},onTapMerchantCouponItem:function(e){var t=void 0,a=void 0,n=this.data.merchantCoupon,i=e.currentTarget.dataset.index,o=n.availableList[i];o.showUseful?(a=!o.checked)&&(t=this.checkCoupons(o,n)):t=o.unUsefulReason,t?this.toast(t):(n.availableList[i].checked=a,this.merchantCoupon.emit("refreshCheckedText",n),this.setData({merchantCoupon:n}))},onTapConfirmMerchantCoupon:function(){var e=this;this.refreshPrice({data:{cellName:"merchantCoupon"},success:function(){e.merchantCoupon.hide()}})},onTapVoucher:function(){this.setData({voucherList:this.snackList.getAvailableList()}),this.snackDiscountModal.show()},onTapVoucherItem:function(e){var t=this,a=e.currentTarget.dataset,n=a.selected,i=a.code,o=void 0;(o=n?this.snackList.unSelectVoucher(i):this.snackList.selectVoucher(i))&&o.then&&o.then((function(){t.setData({voucherList:t.snackList.getAvailableList()})}))},hideSnackDiscountModal:function(){this.snackDiscountModal.hide()},onTapFootMoney:function(){this.priceDetail.render(this.getPriceDetail()),this.refundMigrateDetailModal.hide(),this.priceDetailModal.toggle(),this.stats("b_movie_bcja7384_mc")},hidePriceModal:function(){this.priceDetailModal.hide()},refreshPrice:function(n){e.showLoading({title:"更新价格中"});var i=this,o=n.data,r=n.success,s=n.fail,c=this.data,d=c.maoyanActivityAndCoupon,u=(c.merchantCoupon,c.id),l=c.priceCells,h=c.memberCardId;null==d&&(this.maoyanActivityAndCoupon.emit("setdata"),d=this.data.maoyanActivityAndCoupon);var p=l.filter((function(e){return"discountCard"===e.name}))[0],m=function(){i.maoyanActivityAndCoupon.emit("setdata"),i.merchantCoupon.emit("setdata")};a.request().post("/createorder/v14/price.json").header({"content-type":"application/x-www-form-urlencoded",token:a.$user.token}).send(t({orderId:u,withDiscountCard:!(!p||!p.ext.withDiscountCard),withActivity:d.maoyanActivity.withActivity,chosenCoupon:d.availableList&&JSON.stringify(d.availableList.reduce((function(e,t){var a=t.checked,n=t.code,i=t.source;return a&&e.push({code:n,source:i}),e}),[])),channelId:a.channelId,clientType:"wechat_small_program",orderSource:"movie",dealList:this.snackList.getDealList(),pointCard:void 0,applyCard:this.data.applyCard,memberCardId:h,version_name:getApp().version},o)).host("api").ta().end().then((function(t){e.hideLoading();var a=t.body.data;a?(i.emit("setorderdata",a),m(),r&&r(a)):i.reportError({message:"刷新价格未返回_data"})})).catch((function(t){e.hideLoading();var a=t&&t.res&&t.res.data.error;109901!==a.code?(i.handleError(t),s&&s(),i.emit("refreshorderdata"),m()):e.showModal({content:a.message,showCancel:!1,confirmText:"知道了",complete:function(){i.jumpToOrderlist()}})}))},onTapMobilePhoneLabel:function(){this.setData({inputFocus:!0})},onTouchStartSubmit:function(e){this.pmsWechatRisk=new Promise((function(t){r.params(e,t)}))},onSubmit:a.noRepeatPromise((function(){this.submitPay(),this.stats("b_movie_wb2r7ue1_mc")})),submitPay:function(){var e=this;this.setData({isPaying:!0});var t=a.$user.openId,n=a.$location,i=n.latitude,o=n.longitude,r=n.city,s=(r=void 0===r?{id:1}:r).id,c=this.options,d=c.cinemaId,u=c.orderId,l=this.data,h=l.pricePackage,m=l.priceCells,f=l.order.mobilePhone,y=l.discountCardUnionPay,C=l.hasUnpaidCard,v=a.appId,g=m.reduce((function(e,t){return e[t.name]=t.ext,e}),{}),P=m.reduce((function(e,t){var a=t.name,n=t.ext;return"maoyanActivityAndCoupon"===a?Array.prototype.push.apply(e,n.chosenCoupon):"merchantCoupon"===a&&Array.prototype.push.apply(e,n.chosenMerchantCoupon),e}),[]),k={mobile:f,ci:s,lat:i,lng:o,location:{latitude:i,longitude:o},wechatFingerprint:this.fingerprint,cinemaId:d,orderId:u,uuid:a.$uuid||void 0,clientType:"wechat_small_program",channelId:a.channelId,priceType:h.priceType,payMoney:this.snackList.getPrice(),movieOrderPayMoney:h.payMoney,couponList:JSON.stringify(P),version_name:getApp().version};g.discountCard&&g.discountCard.withDiscountCard&&(k.useDiscountCard=1);var w=this.snackList.getDealList();w&&w.length&&(k.dealList=JSON.stringify(this.snackList.getDealList()),k.goodsVouchers=JSON.stringify(this.snackList.getSelectedVoucherList().map((function(e){return{code:e.code,source:e.source}})))),(y&&y.select||C)&&(k.ememberCard=JSON.stringify({seatOrderId:u,cardPayMoney:y.payMoney,actionType:y.applyType,memberCardId:y.memberCardId,memberCardLifeCycleId:y.memberCardLifeCycleId}),k.memberCardOrderId=C?p:0),Object.assign(k,{openid:t,wxAppId:v,deviceInfoByQQ:a.deviceInfoByQQ()}),this.payData=k;var b=this.pmsWechatRisk.catch((function(){})).then((function(e){k.deviceInfoByQQ=a.deviceInfoByQQ(e)}));b=k.dealList||k.ememberCard?b.then((function(){return e.submitNewUnionPayV5(k)})).then((function(t){e.handlesubmitNewUnionPayV5(t.body)})).catch((function(t){e.handleError(t)})):b.then((function(){return e.submitNormalPay(k)})).then((function(t){e.handleSubmitNormalPay(t.body)})).catch((function(t){if(t.res&&t.res.data)return e.handleSubmitNormalPay(t.res.data);e.handleError(t)}))},submitNormalPay:function(e){var t=a.$user.token;return""===e.lat&&delete e.lat,""===e.lng&&delete e.lng,a.request().post("/createorder/v4/submitpay.json").header({"x-need-ip":"1",token:t}).send(e).host("api").ta().end()},handleSubmitNormalPay:function(t){var n=this;this.setData({isPaying:!1});var i=t.error,o=t.data;t.url;if(i){switch(i.code){case 105601:f(i.message,(function(){a.login().then((function(){n.refresh()}))}));break;case 105604:f(i.message,(function(){n.back()}));break;case 105613:f(i.message,(function(){n.refresh()}));break;case 105609:n.openDynamicModal();break;case 109902:case 109903:f(i.message);break;case 109906:e.showModal({content:i.message,showCancel:!1,confirmText:"知道了",complete:function(){n.jumpToOrderlist()}});break;case 109904:case 109905:case 109907:case 109908:e.showModal({content:i.message,showCancel:!1,confirmText:"知道了",complete:function(){n.cancelOrder(n.options.orderId).then((function(){n.jumpToOrderlist()}))}});break;default:f(i.message)}-1===[105601,105606,105604,105607,105608,105616,105610,105680,105613,105e3,10522,109902,109903,109904,109905,109906,109907,109908].indexOf(i.code)&&n.reportError({message:"核心业务-提交支付错误-".concat(i.message),res:t})}else if(o){if(503===o.fallBackStatus)return void e.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1});if(1===o.payCode)return this.gotoOrderDetail();if("h5cashier"===o.payType)return o.url=JSON.parse(o.url),void a.goto("https://npay.meituan.com/i/cashier/show/index?auth=v2&token=".concat(a.$user.token,"&tradeno=").concat(o.url.tradeNo,"&pay_token=").concat(o.url.payToken,"&pay_success_url=").concat(encodeURIComponent("/movie/pages/order/order?orderId=".concat(this.options.orderId).concat(this.data.migrate.migrating?"&migratesuccess=true":"","&showPopup=true"))));this.requestPay(o.url)}},submitNewUnionPayV5:function(e){var t=a.$user.token;return a.request().post("/trade/submitNewUnionPayV5.json").header({token:t}).send(e).host("api").ta().end()},handlesubmitNewUnionPayV5:function(t){var n=this;this.setData({isPaying:!1});var i=t.success,o=t.data,r=t.errCode,s=t.errMsg,c=t.allNeedPay;if(i)if(o&&503===o.fallBackStatus)e.showModal({content:"客官，很抱歉！微信支付当前不可用。请切换到猫眼APP、美团APP、大众点评APP 继续购票吧！",showCancel:!1});else if(c!==this.getTotalPrice())f("抱歉，订单价格已变为"+c+"，请确认核对后，再继续支付",(function(){n.requestPay(o.url)}),(function(){n.releaseGoodsRequest(o.sellOrderIdList),n.refresh()}));else{if(this.payData.dealList)try{this.stats("order","b_36surykz",{order_id:o.sellOrderIdList})}catch(e){n.reportError({message:"上报埋点信息b_36surykz失败",e:e})}if(this.payData.ememberCard&&this.stats("order","b_pmcs3xw8"),1===o.payCode)return this.gotoOrderDetail();if("h5cashier"===o.payType)return o.url=JSON.parse(o.url),void a.goto("https://npay.meituan.com/i/cashier/show/index?auth=v2&token=".concat(a.$user.token,"&tradeno=").concat(o.url.tradeNo,"&pay_token=").concat(o.url.payToken,"&pay_success_url=").concat(encodeURIComponent("/movie/pages/order/order?orderId=".concat(this.options.orderId).concat(this.data.migrate.migrating?"&migratesuccess=true":"","&showPopup=true"))));h=o.sellOrderIdList,this.requestPay(o.url)}else{if(-1!==m.indexOf(r))e.showModal({content:s,showCancel:!1,confirmText:"知道了",complete:function(){n.jumpToOrderlist()}});else switch(r){case 105610:f(s,(function(){n.back()}));break;case 1e4:f(s,(function(){n.refresh()}));break;case 105609:n.openDynamicModal();break;case 634:case 635:f(s);break;case 632:case 633:case 636:case 637:e.showModal({content:s,showCancel:!1,confirmText:"知道了",complete:function(){n.cancelOrder(n.options.orderId).then((function(){n.jumpToOrderlist()}))}});break;default:f(s)}-1===[605,606,105613,609,610,612,1e4,620,622,105610,628,630,105680,105681,105682,632,633,634,635,636,637,105622,105623].concat(m).indexOf(r)&&n.reportError({message:"核心业务-提交合单支付错误-".concat(s),res:t})}},requestPay:function(a){var n=this;e.requestPayment(t({},JSON.parse(a),{success:function(){n.isPaid=!0,n.gotoOrderDetail()},fail:function(e){e.errMsg&&-1!==e.errMsg.indexOf("cancel")?n.jumpToOrderlist():(n.toast("支付异常，请稍后再试"),e.message="核心业务-确认订单页支付错误",n.reportError(e))}}))},gotoOrderDetail:function(){var t=this.options.orderId;this.stats("pay","paysuccess",{order_id:t});try{this.stats("b_movie_wyp35e5e_mv",{order_id:t,custom:{seq_no_type:+!!this.data.order.sectionSeats[0].sectionName,seq_user_type:+(this.data.order.sectionSeats.length>1)}})}catch(e){}e.redirectTo({url:"./order?orderId="+t+(this.data.migrate.migrating?"&migratesuccess=true":"")+"&frombuy=1&showPopup=true"})},getPriceDetail:function(){return{movie:this.data.pricePackage.priceDetails,discount:this.data.discountCardUnionPay,snack:this.snackList.getPriceItems(),totalCount:this.data.order.totalCount}},getTotalPrice:function(e){var t=e||this.data,a=t.pricePackage,n=t.discountCardUnionPay,i=t.hasUnpaidCard,o=(a&&a.payMoney||0)+(n&&n.select||i?n.payMoney:0)+this.snackList.getPrice();return o.toString().split(".")[1]&&o.toString().split(".")[1].length>2&&(o=+o.toFixed(2)),o},back:function(){var t=this.options.backUrl;t?e.redirectTo({url:t}):this.goto(-1)},refresh:function(){e.redirectTo({url:"./buy?"+a.queryStringify(this.options)})},releaseGoods:function(){this.isRelease="android"===e.getSystemInfoSync().platform,h&&(this.releaseGoodsRequest(h),e.showToast({title:"订单取消中",icon:"loading",duration:1e4}))},releaseGoodsRequest:function(t){var n=this;a.request().get("/ordercenter/release.json").header({token:a.$user.token,"content-type":"application/x-www-form-urlencoded"}).query({userId:a.$user.userId,orderIds:t,token:a.$user.token}).host("api").ta().end().then((function(t){var a=t.body,n=a.data;a.success&&setTimeout(e.hideToast,n.sleepMsec||100)})).catch((function(t){e.hideToast(),n.handleError(t)})).then((function(){e.hideToast()}))},onInputMobile:function(e){this.data.order.mobilePhone=e.detail.value},onChangeMobile:function(e){this.setData({inputFocus:!1,inputError:!/^1\d{10}$/.test(e.detail.value)})},onModalConfirm:function(){var t={modalHidden:!0};this.data.timeover&&(t.timeover=!1,e.navigateBack()),this.setData(t)},togglePanel:function(){this.setData({panelExpand:!this.data.panelExpand})},onTapRefundMigrateDetail:function(){this.priceDetailModal.hide(),this.refundMigrateDetailModal.toggle()},hideRefundMigrateModal:function(){this.refundMigrateDetailModal.hide()},doNothing:function(){},openDynamicModal:function(){this.notifyCache?this.setData({myNotify:this.notifyCache}):f("当前购票需完成实名信息登记，请重新下单",(function(){e.navigateBack()}))},closeDynamicModal:function(){this.setData({myNotify:null})},cancelOrder:function(e){var t=this;return a.request().delete("/order/v5/order/".concat(e,".json?scene=6")).header({token:a.$user.token}).host("api").ta().end().then((function(e){e.body.data&&-1!==e.body.data.id||t.reportError({res:e,message:"核心业务-取消订单失败"})})).catch((function(e){var a=e.stack,n=e.message;t.reportError({message:"核心业务-取消订单失败-".concat(n),error:{stack:a,message:n}})}))},jumpToOrderlist:function(){this.options.fromList?e.navigateBack():a.goto("/pt-skyline/order/order-list")}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/order/buy.js'});require("movie/pages/order/buy.js");$gwx15_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_13 || [];
function gz$gwx15_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-explain'])
Z([3,'hideExplain'])
Z([a,[3,'mt-modal mt-'],[[2,'?:'],[[7],[3,'hide']],[1,'hide'],[1,'']]])
Z([3,'list'])
Z([[7],[3,'content']])
Z([3,'mt-icon'])
Z([3,'explain'])
Z([a,[3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/migrate-explain-'],[[7],[3,'index']],[3,'.png']])
Z([[7],[3,'order']])
Z([a,[3,'mt-'],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'sibarData']],[3,'orderModalShow']]],[[6],[[7],[3,'migrateExplain']],[3,'hide']]],[1,''],[1,'dontmove']]])
Z([3,'mt-panel mt-show-panel mt-first-panel'])
Z([3,'mt-show'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]]]],[[2,'=='],[[6],[[7],[3,'migrate']],[3,'role']],[1,'target']]])
Z([[10],[[7],[3,'seatsInfo']]])
Z([3,'seats'])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,6]])
Z([a,[3,'mt-order-info mt-'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,9]],[1,''],[1,'filter-gray']]])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,9]])
Z([3,'mt-stamp'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'orderStatusMap']],[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'order']],[3,'uniqueStatus']]],[[6],[[7],[3,'refund']],[3,'refundProgress']]]],[1,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-finish.png']])
Z([[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,7]])
Z([[6],[[7],[3,'exchange']],[3,'originId']])
Z([[6],[[7],[3,'exchange']],[3,'exchangeCode']])
Z([[6],[[7],[3,'exchange']],[3,'codeList']])
Z([[6],[[7],[3,'exchange']],[3,'qrcode']])
Z(z[19])
Z([a,[3,'https://wx.maoyan.com/qr?text\x3d'],z[25]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]]]],[[2,'!=='],[[6],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]],[3,'status']],[1,2]]],[[2,'=='],[[6],[[7],[3,'migrate']],[3,'role']],[1,'target']]])
Z([3,'mt-ticket-state'])
Z([[2,'=='],[[6],[[6],[[7],[3,'migrate']],[[6],[[7],[3,'migrate']],[3,'role']]],[3,'status']],[1,1]])
Z([3,'mt-ticket-state-icon'])
Z(z[19])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-wait-box.png'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-wait-ticket.png'])
Z(z[31])
Z(z[19])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-fail.png'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,6]],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,7]]])
Z(z[29])
Z(z[31])
Z(z[19])
Z([[6],[[6],[[7],[3,'abnormalStatusMap']],[[6],[[7],[3,'order']],[3,'uniqueStatus']]],[3,'icon']])
Z([[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,6]])
Z(z[34])
Z([[2,'&&'],[[2,'!='],[[7],[3,'source']],[1,'orderlist']],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,7]]])
Z([[2,'||'],[[6],[[7],[3,'relation']],[3,'relatedDeal']],[[6],[[7],[3,'relation']],[3,'relatedDiscountCard']]])
Z([3,'mt-panel'])
Z([[6],[[7],[3,'relation']],[3,'relatedDeal']])
Z([3,'onTapNavi'])
Z([a,[3,'mt-related-deal '],[[2,'?:'],[[6],[[7],[3,'relation']],[3,'relatedDiscountCard']],[1,'mt-one-px-border-bottom'],[1,'']]])
Z([3,'/pt-skyline/order/order-list'])
Z([3,'mt-icon-snack'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/snack.png'])
Z([3,'mt-path'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/path.png'])
Z([[6],[[7],[3,'relation']],[3,'relatedDiscountCard']])
Z([3,'jumpToMemberCard'])
Z([3,'mt-related-deal'])
Z([[6],[[6],[[7],[3,'relation']],[3,'relatedDiscountCard']],[3,'jumpUrl']])
Z([3,'mt-icon-discount'])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/discount-card.png'])
Z(z[54])
Z(z[55])
Z([[6],[[7],[3,'cinema']],[3,'id']])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([3,'2443'])
Z([3,'mt-order mt-panel'])
Z([3,'mt-button-box'])
Z([[6],[[7],[3,'migrate']],[3,'display']])
Z([[2,'||'],[[6],[[7],[3,'refund']],[3,'shouldDisplayRefund']],[[6],[[7],[3,'refund']],[3,'refundProgress']]])
Z([[2,'||'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'desc']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'desc']]]]])
Z([3,'mt-tips-container mt-one-px-border-top'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'desc']]]])
Z([3,'mt-tip-icon'])
Z([a,[3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/support-'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'allow']]]],z[7][3]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'desc']]]])
Z(z[74])
Z([a,z[75][1],[[2,'!'],[[2,'!'],[[6],[[7],[3,'migrate']],[3,'allow']]]],z[7][3]])
Z([3,'onTapMap'])
Z([3,'mt-map'])
Z(z[19])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/map.png'])
Z([[6],[[7],[3,'sibarData']],[3,'orderModalShow']])
Z([3,'closeOrderModal'])
Z([3,'mt-order-modal'])
Z([3,'mt-title mt-popups mt-single-line'])
Z([3,'mt-modal-icon'])
Z([3,'mt-modal-succeed-lil'])
Z([3,'https://s0.pipi.cn/wxapp/images/order/ordermodal-success-lil.png'])
Z(z[84])
Z([3,'mt-modal-close'])
Z([3,'https://s0.pipi.cn/wxapp/images/order/ordermodal-closed.png'])
Z([3,'jumpToAdLink'])
Z([3,'mt-image'])
Z([[6],[[7],[3,'sibarData']],[3,'link']])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'sibarData']],[3,'imageUrl']])
Z([[6],[[7],[3,'sibarData']],[3,'showAdLabel']])
Z([3,'mt-ad-icon'])
Z([3,'widthFix'])
Z([3,'//obj.pipi.cn/festatic/common/image/a5b381377ca02b4ccd0734d70bc9e100.png'])
Z([[10],[[7],[3,'migrateExplain']]])
Z(z[0])
Z([3,'migrateModalCancel'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'shouldDisplayRefund']]],[[2,'!'],[[6],[[7],[3,'refund']],[3,'refundProgress']]]],[1,'migrateModalCancel'],[1,'migrateModalConfirm']])
Z([3,'关闭'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'shouldDisplayRefund']]],[[2,'!'],[[6],[[7],[3,'refund']],[3,'refundProgress']]]],[1,'知道了'],[1,'查看退款进度']])
Z([[2,'!'],[[7],[3,'migrateModalShow']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'refund']],[3,'shouldDisplayRefund']]],[[2,'!'],[[6],[[7],[3,'refund']],[3,'refundProgress']]]])
Z(z[29])
Z([3,'https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/checked.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_13=true;
var x=['./movie/pages/order/order.wxml','./_seats-info.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
d_[x[0]]["modal-explain"]=function(e,s,r,gg){
var z=gz$gwx15_XC_13_1()
var b=x[0]+':modal-explain'
r.wxVkey=b
gg.f=$gdc(f_["./movie/pages/order/order.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'image',['class',5,'data-id',1,'src',2],[],cF,fE,gg)
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,4,oD,e,s,gg,xC,'list','index','')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_13_1()
var x3Q=e_[x[0]].i
var o4Q=e_[x[0]].j
_ai(x3Q,x[1],e_,x[0],1,1)
var f5Q=_v()
_(r,f5Q)
if(_oz(z,8,e,s,gg)){f5Q.wxVkey=1
var h7Q=_n('view')
_rz(z,h7Q,'class',9,e,s,gg)
var o0Q=_n('view')
_rz(z,o0Q,'class',10,e,s,gg)
var tCR=_n('view')
_rz(z,tCR,'class',11,e,s,gg)
var eDR=_v()
_(tCR,eDR)
if(_oz(z,12,e,s,gg)){eDR.wxVkey=1
}
var bER=_v()
_(tCR,bER)
var oFR=_oz(z,14,e,s,gg)
var xGR=_gd(x[0],oFR,e_,d_)
if(xGR){
var oHR=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
bER.wxXCkey=3
xGR(oHR,oHR,bER,gg)
gg.f=cur_globalf
}
else _w(oFR,x[0],1,1599)
eDR.wxXCkey=1
_(o0Q,tCR)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,15,e,s,gg)){lAR.wxVkey=1
var fIR=_n('view')
_rz(z,fIR,'class',16,e,s,gg)
var cJR=_v()
_(fIR,cJR)
if(_oz(z,17,e,s,gg)){cJR.wxVkey=1
var oLR=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(cJR,oLR)
}
var hKR=_v()
_(fIR,hKR)
if(_oz(z,21,e,s,gg)){hKR.wxVkey=1
var cMR=_n('view')
var oNR=_v()
_(cMR,oNR)
if(_oz(z,22,e,s,gg)){oNR.wxVkey=1
}
var lOR=_v()
_(cMR,lOR)
if(_oz(z,23,e,s,gg)){lOR.wxVkey=1
}
var aPR=_v()
_(cMR,aPR)
if(_oz(z,24,e,s,gg)){aPR.wxVkey=1
}
var tQR=_v()
_(cMR,tQR)
if(_oz(z,25,e,s,gg)){tQR.wxVkey=1
var eRR=_mz(z,'image',['mode',26,'src',1],[],e,s,gg)
_(tQR,eRR)
}
oNR.wxXCkey=1
lOR.wxXCkey=1
aPR.wxXCkey=1
tQR.wxXCkey=1
tQR.wxXCkey=3
_(hKR,cMR)
}
cJR.wxXCkey=1
cJR.wxXCkey=3
hKR.wxXCkey=1
hKR.wxXCkey=3
_(lAR,fIR)
}
var aBR=_v()
_(o0Q,aBR)
if(_oz(z,28,e,s,gg)){aBR.wxVkey=1
var bSR=_n('view')
_rz(z,bSR,'class',29,e,s,gg)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,30,e,s,gg)){oTR.wxVkey=1
var xUR=_n('view')
var oVR=_mz(z,'image',['class',31,'mode',1,'src',2],[],e,s,gg)
_(xUR,oVR)
var fWR=_n('image')
_rz(z,fWR,'src',34,e,s,gg)
_(xUR,fWR)
_(oTR,xUR)
}
else{oTR.wxVkey=2
var cXR=_mz(z,'image',['class',35,'mode',1,'src',2],[],e,s,gg)
_(oTR,cXR)
}
oTR.wxXCkey=1
oTR.wxXCkey=3
oTR.wxXCkey=3
_(aBR,bSR)
}
else if(_oz(z,38,e,s,gg)){aBR.wxVkey=2
var hYR=_n('view')
_rz(z,hYR,'class',39,e,s,gg)
var c1R=_mz(z,'image',['class',40,'mode',1,'src',2],[],e,s,gg)
_(hYR,c1R)
var oZR=_v()
_(hYR,oZR)
if(_oz(z,43,e,s,gg)){oZR.wxVkey=1
var o2R=_n('image')
_rz(z,o2R,'src',44,e,s,gg)
_(oZR,o2R)
}
oZR.wxXCkey=1
oZR.wxXCkey=3
_(aBR,hYR)
}
lAR.wxXCkey=1
lAR.wxXCkey=3
aBR.wxXCkey=1
aBR.wxXCkey=3
aBR.wxXCkey=3
_(h7Q,o0Q)
var o8Q=_v()
_(h7Q,o8Q)
if(_oz(z,45,e,s,gg)){o8Q.wxVkey=1
}
var c9Q=_v()
_(h7Q,c9Q)
if(_oz(z,46,e,s,gg)){c9Q.wxVkey=1
var l3R=_n('view')
_rz(z,l3R,'class',47,e,s,gg)
var a4R=_v()
_(l3R,a4R)
if(_oz(z,48,e,s,gg)){a4R.wxVkey=1
var e6R=_mz(z,'navigator',['catchtap',49,'class',1,'data-url',2],[],e,s,gg)
var b7R=_mz(z,'image',['class',52,'src',1],[],e,s,gg)
_(e6R,b7R)
var o8R=_mz(z,'image',['class',54,'src',1],[],e,s,gg)
_(e6R,o8R)
_(a4R,e6R)
}
var t5R=_v()
_(l3R,t5R)
if(_oz(z,56,e,s,gg)){t5R.wxVkey=1
var x9R=_mz(z,'view',['bindtap',57,'class',1,'data-url',2],[],e,s,gg)
var o0R=_mz(z,'image',['class',60,'src',1],[],e,s,gg)
_(x9R,o0R)
var fAS=_mz(z,'image',['class',62,'src',1],[],e,s,gg)
_(x9R,fAS)
_(t5R,x9R)
}
a4R.wxXCkey=1
a4R.wxXCkey=3
t5R.wxXCkey=1
t5R.wxXCkey=3
_(c9Q,l3R)
}
var cBS=_mz(z,'bannerAd',['cinemaId',64,'movieId',1,'positionId',2],[],e,s,gg)
_(h7Q,cBS)
var hCS=_n('view')
_rz(z,hCS,'class',67,e,s,gg)
var cES=_n('view')
_rz(z,cES,'class',68,e,s,gg)
var oFS=_v()
_(cES,oFS)
if(_oz(z,69,e,s,gg)){oFS.wxVkey=1
}
var lGS=_v()
_(cES,lGS)
if(_oz(z,70,e,s,gg)){lGS.wxVkey=1
}
oFS.wxXCkey=1
lGS.wxXCkey=1
_(hCS,cES)
var oDS=_v()
_(hCS,oDS)
if(_oz(z,71,e,s,gg)){oDS.wxVkey=1
var aHS=_n('view')
_rz(z,aHS,'class',72,e,s,gg)
var tIS=_v()
_(aHS,tIS)
if(_oz(z,73,e,s,gg)){tIS.wxVkey=1
var bKS=_mz(z,'image',['class',74,'src',1],[],e,s,gg)
_(tIS,bKS)
}
var eJS=_v()
_(aHS,eJS)
if(_oz(z,76,e,s,gg)){eJS.wxVkey=1
var oLS=_mz(z,'image',['class',77,'src',1],[],e,s,gg)
_(eJS,oLS)
}
tIS.wxXCkey=1
tIS.wxXCkey=3
eJS.wxXCkey=1
eJS.wxXCkey=3
_(oDS,aHS)
}
oDS.wxXCkey=1
oDS.wxXCkey=3
_(h7Q,hCS)
var xMS=_mz(z,'view',['bindtap',79,'class',1],[],e,s,gg)
var oNS=_mz(z,'image',['mode',81,'src',1],[],e,s,gg)
_(xMS,oNS)
_(h7Q,xMS)
o8Q.wxXCkey=1
c9Q.wxXCkey=1
c9Q.wxXCkey=3
_(f5Q,h7Q)
}
var c6Q=_v()
_(r,c6Q)
if(_oz(z,83,e,s,gg)){c6Q.wxVkey=1
var fOS=_mz(z,'view',['bindtap',84,'class',1],[],e,s,gg)
var cPS=_n('view')
_rz(z,cPS,'class',86,e,s,gg)
var oRS=_n('view')
_rz(z,oRS,'class',87,e,s,gg)
var cSS=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
_(oRS,cSS)
var oTS=_mz(z,'image',['bindtap',90,'class',1,'src',2],[],e,s,gg)
_(oRS,oTS)
_(cPS,oRS)
var lUS=_mz(z,'image',['bindtap',93,'class',1,'data-link',2,'mode',3,'src',4],[],e,s,gg)
_(cPS,lUS)
var hQS=_v()
_(cPS,hQS)
if(_oz(z,98,e,s,gg)){hQS.wxVkey=1
var aVS=_mz(z,'image',['class',99,'mode',1,'src',2],[],e,s,gg)
_(hQS,aVS)
}
hQS.wxXCkey=1
hQS.wxXCkey=3
_(fOS,cPS)
_(c6Q,fOS)
}
var tWS=_v()
_(r,tWS)
var eXS=_oz(z,103,e,s,gg)
var bYS=_gd(x[0],eXS,e_,d_)
if(bYS){
var oZS=_1z(z,102,e,s,gg) || {}
var cur_globalf=gg.f
tWS.wxXCkey=3
bYS(oZS,oZS,tWS,gg)
gg.f=cur_globalf
}
else _w(eXS,x[0],1,8840)
var x1S=_mz(z,'modal',['bindcancel',104,'bindconfirm',1,'cancelText',2,'confirmText',3,'hidden',4,'noCancel',5],[],e,s,gg)
var o2S=_mz(z,'image',['class',110,'src',1],[],e,s,gg)
_(x1S,o2S)
_(r,x1S)
_ic(x[2],e_,x[0],e,s,r,gg);
f5Q.wxXCkey=1
f5Q.wxXCkey=3
c6Q.wxXCkey=1
c6Q.wxXCkey=3
x3Q.pop()
o4Q.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/order.wxml'] = [$gwx15_XC_13, './movie/pages/order/order.wxml'];else __wxAppCode__['movie/pages/order/order.wxml'] = $gwx15_XC_13( './movie/pages/order/order.wxml' );
	;__wxRoute = "movie/pages/order/order";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/order/order.js";define("movie/pages/order/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../scripts/movie.js"),require("../../scripts/user.js");var a=require("../../scripts/global.js"),r=require("../../scripts/page.js"),o=require("../../scripts/date2.js"),i=require("./_seats-info.js"),n=require("../../scripts/advert.js"),s=!1,d={hasShownTimeout:!1,data:{sibarData:{orderModalShow:!1,imageUrl:"",titleDesc:"",link:"",showAdLabel:!1,adId:"",materialId:""},migrateModalShow:!1,refundProgressMap:{0:"申请退款",1:"退款中",2:"退款成功",3:"退款失败"},migrateProgressMap:{0:"申请改签",1:"改签中",2:"已改签",3:"改签失败",4:"改签失败",5:"改签失败",6:"改签失败",7:"改签失败"},migrateExplain:{hide:!0,content:[]},abnormalStatusMap:{6:{title:"正在出票...",icon:"https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-wait-box.png"},7:{title:"出票失败",icon:"https://static.meituan.net/bs/MYFE/wxapp-wallet/file/images/order/ticket-fail.jpg"}},orderStatusMap:{70:"https://obj.pipi.cn/festatic/common/image/13a76d0a8840b4b9c79c9ad85c2e4a3f.png",81:"https://obj.pipi.cn/festatic/common/image/9484a6f9a7e19b49dcaba7c81cee2e2c.png",82:"https://obj.pipi.cn/festatic/common/image/92d9621a25143a102ca79f3486e12467.png",83:"https://obj.pipi.cn/festatic/common/image/7779d933ec8cfe1d354d1026c08b7615.png"}},val_cid:"c_movie_27epzcuf",onLoad:function(e){this.options=e,this.seatsInfo=new i({page:this}),this.setData(e),d.val_val={custom:{orderId:this.options.orderId}}},onShow:function(){var e=this;a.user().then((function(){e.onPullDownRefresh()}))},onPullDownRefresh:function(){this.getOrderInfo(this.options)},jumpToMemberCard:function(e){var t=e.currentTarget.dataset.url;a.goto(t)},fetchSibar:function(t,r){var o=this;n.fetch({positionIds:"2442",cinemaId:t&&t.id,movieId:r},(function(i){if(i&&i[0]&&i[0].content&&i[0].content.url&&i[0].link){o.setData({sibarData:e(e({orderModalShow:!0},i[0]),{},{imageUrl:i[0].content.url})}),o.options.showPopup=!1;try{var n=i[0];o.stats("view","b_cy70t5em",{movie_id:r,cinemaid:t&&t.id,ad_id:o.data.sibarData&&o.data.sibarData.adId,custom:{positionId:"2442",materialId:n&&n.materialId,ci:a.$location.city?a.$location.city.id:0}},{cid:"c_hw1gt8n5",category:"rediantong"})}catch(e){}}}))},closeOrderModal:function(){this.setData({sibarData:{orderModalShow:!1,imageUrl:"",link:""}})},jumpToAdLink:function(e){try{var r=this.data,o=r.movie,i=r.cinema,n=r.sibarData;this.stats("b_xmm5sgjk",{ad_id:n&&n.adId,movie_id:o&&o.id,cinemaid:i&&i.id,custom:{positionId:"2442",ci:a.$location.city?a.$location.city.id:0,materialId:n&&n.materialId,scheme:""}},{cid:"c_hw1gt8n5",category:"rediantong"})}catch(e){}var s=e.target.dataset.link;/^(http?:\/\/|https?:\/\/)/.test(s)&&(s="/index/pages/h5/h5?weburl=".concat(encodeURIComponent(s))),t.navigateTo({url:s}),this.setData({sibarData:{orderModalShow:!1,imageUrl:"",link:""}})},getOrderInfo:function(e){var r=this;return a.request().get("/queryorder/v1/detail.json").query({orderId:e.orderId,clientType:"touch",channelId:a.channelId}).header({token:a.$user.token,"content-type":"multipart/form-data"}).host("api").ta().end().then((function(e){return e.body.data})).then((function(a){if(0===a.order.uniqueStatus&&!e.frombuy)throw t.redirectTo({url:"./buy?orderId="+a.id+"&fromList=1"}),new Error("notpay");if(2===a.order.uniqueStatus)throw r.hasShownTimeout||(r.hasShownTimeout=!0,t.showModal({content:"支付超时",showCancel:!1,complete:function(){t.navigateBack()}})),new Error("notpay");return a})).then((function(e){return e.showTime=e.show.showTimeRangeDesc||"".concat(o(e.show.startTime).toString("MM月dd日 HH:mm")," - ").concat(o(e.show.endTime).toString("HH:mm")),e})).then((function(t){t.exchange||(t.exchange={}),t.exchange.originIdChunk=a.code(t.exchange.originId),t.exchange.exchangeCodeChunk=a.code(t.exchange.exchangeCode),r.seatsInfo.render(t.sectionSeats||[]),r.setData(t),r.setData({migrateModalShow:!("true"!=r.data.migratesuccess||"target"!=t.migrate.role||!t.migrate.target||2!=t.migrate.target.status||t.order.refundStatus||t.order.exchangeStatus||s)});var o=t.migrate.role,i=t.migrate[o];if((6==t.order.uniqueStatus||i&&1==i.status&&"target"==o||e.frombuy&&0===t.order.uniqueStatus)&&setTimeout((function(){r.getOrderInfo(e)}),2e3),-1!==[1,2].indexOf(t.order.fixStatus))try{this.stats("b_movie_vqi0zej8_mv",{order_id:t.id,custom:{status:t.order.fixStatus,seq_user_type:+(t.sectionSeats.length>1),seq_no_type:+!!t.sectionSeats[0].sectionName}})}catch(e){}if(1===t.order.fixStatus&&r.options.showPopup)try{r.fetchSibar(t.cinema,t.movie.id)}catch(e){}})).catch((function(e){var t=e&&e.res&&e.res.data.error;if(t&&-1===[100002].indexOf(t.code)&&r.reportError({message:"核心业务-订单详情-".concat(t.message),error:t}),e instanceof Error&&"notpay"===e.message)return console.log("movie/pages/order/order: 未支付订单");r.data.id?r.handleError(e):r.handleError(e,"page")}))},onTapMap:function(){var e=this.data.cinema;t.openLocation({name:e.name,latitude:Number(e.lat),longitude:Number(e.lng),address:e.address})},onTapMobile:function(e){var r=[e.target.dataset.mobile];t.showActionSheet({itemList:r,itemColor:a.theme,success:function(e){var a=e.cancel,o=e.tapIndex;a||t.makePhoneCall({phoneNumber:r[o]})}})},applyRefund:function(){var e=this,t=this.data,r=t.refund,o=t.orderId,i=t.source;r.allow||r.refundProgress?a.request().get("/queryorder/v1/refunddetail.json").header({token:a.$user.token}).query({token:a.$user.token,orderId:o}).host("api").ta().end().then((function(e){var t=e.body.data.status,r={url:"/movie/pages/order/refund/apply?orderId="+o};t&&(r={url:"/movie/pages/order/refund/detail?orderId="+o}),"orderlist"==i&&(r.url+="&source="+i),a.goto(r.url)})).catch((function(t){var a=t&&t.res&&t.res.data.error;a&&-1===[100002].indexOf(a.code)&&e.reportError({message:"核心业务-退款详情-".concat(a.message),error:a}),e.handleError(t)})):this.toast(r.notAllowRefundReason)},showExplain:function(){var e=this;a.request().get("/order/v6/"+this.data.orderId+"/migrate.json").query({clientType:"touch",channelId:a.channelId}).header("token",a.$user.token).header("content-type","multipart/form-data").host("api").ta().end().then((function(t){var a=t.body.data,r={content:[]};if(a.allow){r.hide=!1;for(var o=1;o<4;o++)r.content.push(a["explain"+o].split("\n"));e.setData({migrateExplain:r})}else e.toast(a.denyReason)})).catch((function(t){e.handleError(t)}))},hideExplain:function(e){if("explain"!==e.target.dataset.id){var t=this.data;t.migrateExplain.hide=!0,this.setData(t)}},applyMigrate:function(){var e=this.data,a=e.cinema,r=e.movie,i=e.show,n=e.orderId,s=e.source,d=e.seats,c=o(i.startTime).toString("yyyy-MM-dd"),u={url:"/movie/pages/cinema/cinema?cinemaId="+a.id+"&movieId="+r.id+"&movieName="+r.name+"&day="+c+"&sourceOrderId="+n+"&seatCount="+d.count};"orderlist"==s?(u.url+="&source="+s,t.navigateTo(u)):t.redirectTo(u)},onHide:function(){this.data.migrateExplain.hide=!1},migrateModalConfirm:function(){t.redirectTo({url:"/movie/pages/order/refund/detail?orderId="+this.data.id})},migrateModalCancel:function(){s=!0,this.setData({migrateModalShow:!1})},back:function(){t.navigateBack()}};r(d);
},{isPage:true,isComponent:true,currentFile:'movie/pages/order/order.js'});require("movie/pages/order/order.js");$gwx15_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_14 || [];
function gz$gwx15_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'count']])
Z([3,'cashierMoney.value'])
Z([3,'mt-info-cell mt-one-px-border-both'])
Z([[10],[[7],[3,'cashierMoney']]])
Z([3,'listItem'])
Z([[6],[[7],[3,'refundFee']],[3,'value']])
Z([[10],[[7],[3,'refundFee']]])
Z(z[4])
Z(z[5])
Z([[10],[[7],[3,'refundMoney']]])
Z(z[4])
Z([[2,'||'],[[6],[[7],[3,'couponMoney']],[3,'value']],[[6],[[7],[3,'pointCardMoney']],[3,'value']]])
Z(z[2])
Z([[6],[[7],[3,'couponMoney']],[3,'value']])
Z([[10],[[7],[3,'couponMoney']]])
Z(z[4])
Z([[6],[[7],[3,'pointCardMoney']],[3,'value']])
Z([[10],[[7],[3,'pointCardMoney']]])
Z(z[4])
Z([3,'modalCancel'])
Z([3,'modalConfirm'])
Z([3,'取消'])
Z([3,'确定'])
Z([[7],[3,'modalHidden']])
Z([3,'确认提交'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_14=true;
var x=['./movie/pages/order/refund/apply.wxml','../../../tpls/_apply.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_14_1()
var c4S=e_[x[0]].i
var h5S=e_[x[0]].j
_ai(c4S,x[1],e_,x[0],1,1)
var o6S=_v()
_(r,o6S)
if(_oz(z,0,e,s,gg)){o6S.wxVkey=1
var c7S=_n('view')
var o8S=_v()
_(c7S,o8S)
if(_oz(z,1,e,s,gg)){o8S.wxVkey=1
var a0S=_n('view')
_rz(z,a0S,'class',2,e,s,gg)
var bCT=_v()
_(a0S,bCT)
var oDT=_oz(z,4,e,s,gg)
var xET=_gd(x[0],oDT,e_,d_)
if(xET){
var oFT=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
bCT.wxXCkey=3
xET(oFT,oFT,bCT,gg)
gg.f=cur_globalf
}
else _w(oDT,x[0],1,730)
var tAT=_v()
_(a0S,tAT)
if(_oz(z,5,e,s,gg)){tAT.wxVkey=1
var fGT=_v()
_(tAT,fGT)
var cHT=_oz(z,7,e,s,gg)
var hIT=_gd(x[0],cHT,e_,d_)
if(hIT){
var oJT=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
fGT.wxXCkey=3
hIT(oJT,oJT,fGT,gg)
gg.f=cur_globalf
}
else _w(cHT,x[0],1,823)
}
var eBT=_v()
_(a0S,eBT)
if(_oz(z,8,e,s,gg)){eBT.wxVkey=1
var cKT=_v()
_(eBT,cKT)
var oLT=_oz(z,10,e,s,gg)
var lMT=_gd(x[0],oLT,e_,d_)
if(lMT){
var aNT=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cKT.wxXCkey=3
lMT(aNT,aNT,cKT,gg)
gg.f=cur_globalf
}
else _w(oLT,x[0],1,913)
}
tAT.wxXCkey=1
eBT.wxXCkey=1
_(o8S,a0S)
}
var l9S=_v()
_(c7S,l9S)
if(_oz(z,11,e,s,gg)){l9S.wxVkey=1
var tOT=_n('view')
_rz(z,tOT,'class',12,e,s,gg)
var ePT=_v()
_(tOT,ePT)
if(_oz(z,13,e,s,gg)){ePT.wxVkey=1
var oRT=_v()
_(ePT,oRT)
var xST=_oz(z,15,e,s,gg)
var oTT=_gd(x[0],xST,e_,d_)
if(oTT){
var fUT=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
oRT.wxXCkey=3
oTT(fUT,fUT,oRT,gg)
gg.f=cur_globalf
}
else _w(xST,x[0],1,1333)
}
var bQT=_v()
_(tOT,bQT)
if(_oz(z,16,e,s,gg)){bQT.wxVkey=1
var cVT=_v()
_(bQT,cVT)
var hWT=_oz(z,18,e,s,gg)
var oXT=_gd(x[0],hWT,e_,d_)
if(oXT){
var cYT=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
cVT.wxXCkey=3
oXT(cYT,cYT,cVT,gg)
gg.f=cur_globalf
}
else _w(hWT,x[0],1,1445)
}
ePT.wxXCkey=1
bQT.wxXCkey=1
_(l9S,tOT)
}
o8S.wxXCkey=1
l9S.wxXCkey=1
_(o6S,c7S)
}
var oZT=_mz(z,'modal',['bindcancel',19,'bindconfirm',1,'cancelText',2,'confirmText',3,'hidden',4,'title',5],[],e,s,gg)
_(r,oZT)
_ic(x[2],e_,x[0],e,s,r,gg);
o6S.wxXCkey=1
c4S.pop()
h5S.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/refund/apply.wxml'] = [$gwx15_XC_14, './movie/pages/order/refund/apply.wxml'];else __wxAppCode__['movie/pages/order/refund/apply.wxml'] = $gwx15_XC_14( './movie/pages/order/refund/apply.wxml' );
	;__wxRoute = "movie/pages/order/refund/apply";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/order/refund/apply.js";define("movie/pages/order/refund/apply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../../scripts/movie.js"),require("../../../scripts/user.js");var r=require("../../../scripts/global.js"),t=require("../../../scripts/page.js"),o=require("../../../scripts/risk.js");t({data:{modalHidden:!0},onLoad:function(e){var n=this;this.setData(e);var t=e.orderId;this.loading(),r.request().get("/queryorder/v1/refunddetail.json").header({token:r.$user.token}).query({token:r.$user.token,orderId:t}).host("api").ta().end().then((function(e){var r=e.body.data,t=r.refundInfo,o=r.toRefundInfo,a=[],u={cashierMoney:"现金将于1-7个工作日内退还到原支付方",couponMoney:"优惠券将退至您的账户中",withPointCard:"点数退回礼品卡内"};for(var i in u)t[i]&&a.push(u[i]);a=a.length?"（"+a.join("，")+"）":"";var d={count:{remain:o.refundCountInfo.refundCount,max:o.refundCountInfo.refundMaxCount},mode:{info:"原路退回",remarks:a},cashierMoney:{info:"现金",value:t.cashierMoney,text:t.cashierMoney/100+"元"},refundFee:{info:"手续费",value:t.refundFee,text:(t.refundFee?"-":"")+t.refundFee/100+"元"},refundMoney:{info:"实际退还",value:t.cashierMoney-(t.refundFee||0),text:(t.cashierMoney-(t.refundFee||0))/100+"元"},couponMoney:{info:"优惠券",value:t.couponMoney,text:(t.couponNumber?"（"+t.couponNumber+"张）":"")+t.couponMoney/100+"元"},pointCardMoney:{info:"礼品卡",value:t.withPointCard,text:(t.pointCardNum?"（"+t.pointCardNum+"点）":"")+t.pointCardMoney+"元"}};n.setData(d)})).catch((function(e){return n.handleError(e,"page")})).then((function(){n.loading(!1)}))},applyRefundFunc:function(){var e=this.data.refundFee;e.value?this.setData({modalHidden:!1,modalText:"本次退票会收取"+e.value/100+"元手续费"}):this.submitApply()},submitApply:function(){var t=this,a=this.data.orderId,u=this.data.refundFee,i=this.data.cashierMoney;return o.getRisk().then((function(o){r.request().post("/createorder/v1/refund.json").header({token:r.$user.token,"x-need-ip":"1"}).query({orderId:a,token:r.$user.token,refundMethod:1,uuid:r.$uuid||r.$user.openId}).send(e({refundMoney:(i.value||0)-(u.value||0),refundCommission:u.value||0,platform:2},o)).host("api").ta().end().then((function(){var e={url:"/movie/pages/order/refund/detail?orderId="+t.data.orderId};n.redirectTo(e)})).catch((function(e){return t.handleError(e)}))}))},modalConfirm:function(){this.submitApply(),this.modalCancel()},modalCancel:function(){this.setData({modalHidden:!0})}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/order/refund/apply.js'});require("movie/pages/order/refund/apply.js");$gwx15_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_15 || [];
function gz$gwx15_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_15=true;
var x=['./movie/pages/order/refund/detail.wxml','../../../tpls/_detail.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_15_1()
var a2T=e_[x[0]].i
var t3T=e_[x[0]].j
_ai(a2T,x[1],e_,x[0],1,1)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
a2T.pop()
t3T.pop()
t3T.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[1],x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/refund/detail.wxml'] = [$gwx15_XC_15, './movie/pages/order/refund/detail.wxml'];else __wxAppCode__['movie/pages/order/refund/detail.wxml'] = $gwx15_XC_15( './movie/pages/order/refund/detail.wxml' );
	;__wxRoute = "movie/pages/order/refund/detail";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/order/refund/detail.js";define("movie/pages/order/refund/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../../scripts/movie.js"),require("../../../scripts/user.js");var t=require("../../../scripts/global.js");require("../../../scripts/page.js")({data:{theme:t.$theme},onLoad:function(e){var t=this;this.setData(e),this.loading(),this.fetchRefundData().catch((function(e){return t.handleError(e,"page")})).then((function(){t.loading(!1)}))},fetchRefundData:function(){var e=this,n=this.data.orderId;return t.request().get("/queryorder/v1/refunddetail.json").header({token:t.$user.token}).query({token:t.$user.token,orderId:n}).host("api").ta().end().then((function(t){var n=t.body.data,r=n.refundInfo,o=n.myProgress,a=n.mtProgresses,s=n.showApplyRefundButton,i=r.totalMoney,u=r.cashierMoney,c=r.refundFee,d=r.cashierDetails,l=r.couponMoney,p=r.withPointCard,h=r.pointCardNum,f=r.pointCardNoSuffix,g=[],m=o||[],v=a||[],y=[],j=[];if(l&&y.push(l/100+"元代金券直接返回用户账户"),p&&y.push((h?h+"点退回礼品卡":"")+(f?"(尾号"+f+")":"")),u&&d)if(d.length>1)y.push(u/100+"元分"+d.length+"笔返回"),d.map((function(e,t){y.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),j.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),g.push("第"+(t+1)+"笔："+e.time)}));else{var D=d[0],I=D.toAccounts,q=D.time;I&&I.length&&(1===I.length&&(l||p)?y.push("剩余金额退回"+I[0]):I.map((function(e){y.push(e)}))),g.push(q)}v.length>1?v.map((function(e,t){return e.text=j[t],e.progresses[0].nodes.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""})),e.nodes=e.progresses[0].nodes,e})):1===v.length&&(m=(m.slice(0,m.length-1)||[]).concat(v[0].progresses[0].nodes)),m.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""}));var x={totalMoney:{info:"退款金额",isMoney:!0,value:!!i,text:i/100+"元",remarks:c?"（已扣除手续费"+c/100+"元）":"",isFirst:!0},promoDetail:{info:"退款说明",value:!!d&&!!(d.filter((function(e){return e.promoDetail})).length>0),text:""+(d&&d.filter((function(e){return e.promoDetail})).length>0?d.map((function(e){return e.promoDetail})).join("，"):"")},accounts:{info:"退回账户",value:y.length&&(!!u||!!l)||!!p,isList:!0,textList:y},time:{info:"到账时间",value:g.length,isList:!0,textList:g},process:{mySteps:m,mtSteps:v},showApplyRefundButton:s};e.setData(x)}))},onShow:function(){var e=this,t=0;this.data.interval=setInterval((function(){t>=10?clearInterval(e.data.interval):(t++,e.fetchRefundData().catch((function(t){t.message="核心业务-获取退款信息失败",e.reportError(t)})))}),3e3)},onHide:function(){clearInterval(this.data.interval)},onUnload:function(){clearInterval(this.data.interval)},phoneCall:function(t){e.makePhoneCall({phoneNumber:t.target.dataset.num})},gotoRefundApply:function(){this.data.orderId;e.redirectTo({url:"/movie/pages/order/refund/apply?orderId="+this.data.id})}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/order/refund/detail.js'});require("movie/pages/order/refund/detail.js");